"""Average two invented, aligned triangle meshes. Python 3.10+, standard library only."""

from dataclasses import dataclass
import json
from math import isfinite
from statistics import mean


@dataclass(frozen=True)
class Mesh:
    vertices: tuple[tuple[float, float, float], ...]
    faces: tuple[tuple[int, int, int], ...]


def mean_mesh(meshes):
    """Average corresponding vertices, requiring a common ordered topology."""
    if not meshes:
        raise ValueError("At least one mesh is required.")
    first = meshes[0]
    if not first.vertices:
        raise ValueError("A mesh needs vertices.")
    for mesh in meshes:
        if len(mesh.vertices) != len(first.vertices) or mesh.faces != first.faces:
            raise ValueError("Vertex count and ordered faces must agree.")
        if any(len(vertex) != 3 or not all(map(isfinite, vertex)) for vertex in mesh.vertices):
            raise ValueError("Vertices must contain three finite coordinates.")
    if any(
        len(face) != 3 or len(set(face)) != 3 or any(i < 0 or i >= len(first.vertices) for i in face)
        for face in first.faces
    ):
        raise ValueError("Faces must reference three distinct vertices.")
    vertices = tuple(
        tuple(mean(axis_values) for axis_values in zip(*corresponding_vertices))
        for corresponding_vertices in zip(*(mesh.vertices for mesh in meshes))
    )
    return Mesh(vertices, first.faces)


TRIANGLE = ((0, 1, 2),)
FLAT = Mesh(((0, 0, 0), (1, 0, 0), (0, 1, 0)), TRIANGLE)
RAISED = Mesh(((0, 0, 0), (1, 0, 2), (0, 1, 0)), TRIANGLE)

if __name__ == "__main__":
    result = mean_mesh([FLAT, RAISED])
    print(json.dumps({"vertices": result.vertices, "faces": result.faces}, indent=2))
