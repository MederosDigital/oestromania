# Recovered bicycle motion: provenance and credits

`roadbike-mount-motion.json` is inference-derived motion from the user-provided local clip `5911712-hd_1080_1920_25fps.mp4`, 1.2–5.9 s, processed on-device. ExMR completed 118 frames at 25 fps using YOLO tracking, RTMW-x keypoints, SAM 3D Body features and HaMeR hand features. Its 17-joint mapping is documented inside the JSON. The positions are recovered targets for Logos articulation, not a replacement physics engine or measured motion ground truth.

ExMR, by Tobias Wehrbein and collaborators, derives from GVHMR. Its local license permits educational, research and non-profit use of the software, and excludes commercial use; see `ExMR-LICENSE.txt`. The pipeline also used SAM 3D Body, HaMeR, RTMW, and SMPL-X/MANO assets with their own terms. No model weights, source human meshes, or pretrained assets are distributed here.

`roadbike.glb` is separate: an authored mechanical cleanup fitted to the observed bicycle silhouette and details. It is not the rejected Mister Cadence model, and it is not the neural TripoSG draft. Its exact process and mechanical dimensions are recorded in `roadbike.json`. The raw neural draft is intentionally not part of the runtime bundle.

Single-view limitations: occluded joints were inferred, ExMR reported about 6 cm of world foot-height drift, and the rider exits before a long clean pedal loop is visible. The captured motion is suitable as an approach/mount/initial-pedal reference, not a complete periodic cycle.

Source projects: ExMR https://github.com/twehrbein/ExMR ; GVHMR https://github.com/zju3dv/GVHMR ; SAM 3D Body https://github.com/facebookresearch/sam-3d-body ; HaMeR https://github.com/geopavlakos/hamer ; RTMW https://github.com/open-mmlab/mmpose .
