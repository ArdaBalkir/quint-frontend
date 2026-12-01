# Image series filenames

Include `_s` followed by **1–4 digits** anywhere in each filename:
`brain_s1.tif`, `brain_s01.tif`, `brain_s0001.tif.dzip`, or
`71662533_s0381_resize_Simple Segmentation.png`.
The `_s` token does not have to appear immediately before or after the file
extension. Use only one section identifier per filename so downstream tools
match it unambiguously.

Each numeric section value should be unique within the series. Prefixes, file
extensions, and leading zeros do not distinguish sections: `a_s21.tif` and
`b_s0021.png` overlap. Zero is valid. Gaps and unordered selections are allowed;
for example, sections `01`, `02`, `03`, `10` form a valid series.

The Add/Edit Series dialog checks the selection (including files added in
separate drops) against existing series images and highlights any missing or
duplicate section numbers as a non-blocking warning reminder. Users can still
upload files if needed. Removing a file from the upload list also removes it
from the upload queue.

The series image table displays the parsed section or a naming warning for every
image without blocking conversion.

These checks apply to image series creation/editing and the series overview.
Custom segmentation uploads have a separate workflow.
