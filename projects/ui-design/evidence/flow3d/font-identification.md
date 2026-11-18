# Font identification (FLOW-3D panes)

Method: render each candidate Windows font (files from /mnt/c/Windows/Fonts) and compare to reference text crops from ref-fluids.png.

1. Width fit (ink width vs reference, 6 strings): Tahoma 11px 2.4% error, Segoe UI 11px 3.2%, Arial 11px 3.6%, MS Sans Serif 11px 3.8%; Segoe UI 12px 12.2%, Tahoma 12px 11.5%.
2. Glyph-shape correlation (ink bitmap resized to reference box, Pearson r, 5 strings): Tahoma 11px 0.733 (best), Tahoma 11.5px 0.690, Tahoma 12px 0.685, MS Sans Serif 12px 0.681, Verdana 11px 0.626. Segoe UI not in the top 8.
3. Cross-check: wrapped two-line labels have a 13px line pitch, which equals Tahoma 8pt's line spacing (hhea 2049 + 423 over 2048 upm × 10.667px ≈ 12.9px).
4. Calibration: the schematic rebuilt in Tahoma 10.667px puts 17 measured text runs within ±2px of the reference (Segoe UI 12px gave +3 to +22px over-width).

Conclusion [DER]: Tahoma 8pt, consistent with Qt 5's Windows default "MS Shell Dlg 2" 8pt.
Visual: font-comparison.png. Rebuild vs reference: calibration-compare.png.
