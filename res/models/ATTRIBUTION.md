# 3D model attribution

## Lung (`lung.glb`)

Derived from the **HuBMAP Human Reference Atlas**, 3D Reference Organ for Lung,
Female, v1.4 — `3d-vh-f-lung.glb`, built from the Visible Human female.

- Source: https://cdn.humanatlas.io/digital-objects/ref-organ/lung-female/v1.4/assets/3d-vh-f-lung.glb
- Project: HuBMAP Human Reference Atlas — https://humanatlas.io
- Reference: Börner K. et al. "Human BioMolecular Atlas Program (HuBMAP):
  3D Human Reference Atlas construction and usage." *Nature Methods* 22(4), 2025.
  doi:10.1038/s41592-024-02563-5
- Publisher: HuBMAP (NIH Award OT2OD026671)
- **Licence: Creative Commons Attribution 4.0 International (CC BY 4.0)**
  https://creativecommons.org/licenses/by/4.0/

### Changes made
The original 23.3 MB GLB was compressed with `@gltf-transform/cli meshopt`
(no join or dedup pass, so every node name is preserved) to 3.8 MB.
Geometry, node names and hierarchy are otherwise unmodified.
No structure was added, removed or re-shaped.

### Note for readers
This is a healthy adult female reference body. It is a normal anatomical
reference, not a patient and not pathology, and the segment boundaries are an
idealisation of a structure that varies between people.
