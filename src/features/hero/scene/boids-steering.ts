import * as THREE from "three";

export interface BoidAgentState {
  id: string;
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  speed: number;
  direction: "enter" | "exit";
}

export interface BoidsWeights {
  separation: number;
  alignment: number;
  cohesion: number;
  pathFollow: number;
  separationRadius: number;
  neighborRadius: number;
}

export const DEFAULT_BOIDS_WEIGHTS: BoidsWeights = {
  separation: 1.45,
  alignment: 0.35,
  cohesion: 0.18,
  pathFollow: 1.6,
  separationRadius: 1.05,
  neighborRadius: 2.6,
};

/**
 * Pure XZ boids-inspired crowd steering solver for visitor approach & exit flow.
 * Applies separation, alignment, cohesion, collision avoidance, and path following
 * on top of smooth entrance spline targets.
 *
 * Boids control movement ONLY — they never substitute for rigged 3D character meshes.
 */
export function computeBoidSteering(
  agent: BoidAgentState,
  targetPoint: THREE.Vector3,
  neighbors: BoidAgentState[],
  outForce: THREE.Vector3,
  weights: BoidsWeights = DEFAULT_BOIDS_WEIGHTS,
): THREE.Vector3 {
  outForce.set(0, 0, 0);

  let sepX = 0;
  let sepZ = 0;
  let sepCount = 0;

  let aliX = 0;
  let aliZ = 0;
  let cohX = 0;
  let cohZ = 0;
  let neighborCount = 0;

  for (let i = 0; i < neighbors.length; i++) {
    const other = neighbors[i];
    if (!other || other.id === agent.id) continue;

    const dx = agent.position.x - other.position.x;
    const dz = agent.position.z - other.position.z;
    const distSq = dx * dx + dz * dz;
    if (distSq < 0.0001) continue;

    const dist = Math.sqrt(distSq);

    // Separation (avoid overlapping shoulders & luggage)
    if (dist < weights.separationRadius) {
      const strength = (weights.separationRadius - dist) / weights.separationRadius;
      sepX += (dx / dist) * strength;
      sepZ += (dz / dist) * strength;
      sepCount++;
    }

    // Alignment + Cohesion only among visitors moving the same direction
    if (dist < weights.neighborRadius && other.direction === agent.direction) {
      aliX += other.velocity.x;
      aliZ += other.velocity.z;
      cohX += other.position.x;
      cohZ += other.position.z;
      neighborCount++;
    }
  }

  if (sepCount > 0) {
    outForce.x += (sepX / sepCount) * weights.separation;
    outForce.z += (sepZ / sepCount) * weights.separation;
  }

  if (neighborCount > 0) {
    outForce.x += ((aliX / neighborCount) - agent.velocity.x) * weights.alignment;
    outForce.z += ((aliZ / neighborCount) - agent.velocity.z) * weights.alignment;

    const cx = cohX / neighborCount - agent.position.x;
    const cz = cohZ / neighborCount - agent.position.z;
    outForce.x += cx * weights.cohesion * 0.25;
    outForce.z += cz * weights.cohesion * 0.25;
  }

  // Soft path-following pull toward spline waypoint
  const toTargetX = targetPoint.x - agent.position.x;
  const toTargetZ = targetPoint.z - agent.position.z;
  outForce.x += toTargetX * weights.pathFollow;
  outForce.z += toTargetZ * weights.pathFollow;

  // Clamp maximum steering offset force so visitors stay gracefully on walkways
  const maxForce = 2.2;
  const magSq = outForce.x * outForce.x + outForce.z * outForce.z;
  if (magSq > maxForce * maxForce) {
    const scale = maxForce / Math.sqrt(magSq);
    outForce.x *= scale;
    outForce.z *= scale;
  }

  return outForce;
}
