// Measured top-bar geometry (screenshot px), copied from design/solidworks/schematic.html
const ICONS = [
  // title row
  [2,5,30,33,"3DS logo mark"],[38,16,118,19,"SOLIDWORKS wordmark"],[161,18,54,20,"“Design” suffix"],[573,14,19,20,"Pin menu"],
  [639,10,28,27,"Home"],[684,8,24,29,"New"],[720,21,8,5,"New ▾"],[739,10,33,25,"Open"],[777,20,10,6,"Open ▾"],[798,8,29,29,"Save"],[837,20,8,6,"Save ▾"],
  [865,8,15,29,"Rebuild"],[901,10,28,27,"Options"],[940,20,8,6,"Options ▾"],[963,14,22,19,"Undo"],[998,21,8,5,"Undo ▾"],[1022,15,21,17,"Redo (disabled)"],[1057,21,7,5,"Redo ▾"],[1080,8,25,30,"Select"],
  [1817,14,20,19,"Command prompt glyph"],[2052,15,19,19,"Search"],[2080,20,8,6,"Search ▾"],[2112,9,29,30,"User avatar"],[2166,12,25,23,"Help"],[2223,30,16,3,"Minimize"],[2273,14,23,19,"Collapse"],[2325,14,23,21,"Restore"],[2380,15,17,16,"Close"],
  // CommandManager
  [31,56,28,28,"Extruded Boss/Base"],[114,56,26,28,"Revolved Boss/Base"],[169,55,30,26,"Swept Boss/Base"],[171,90,30,28,"Lofted Boss/Base"],[169,126,32,28,"Boundary Boss/Base"],
  [387,56,25,28,"Extruded Cut"],[448,55,32,28,"Hole Wizard"],[461,145,10,4,"Hole Wizard ▾"],[518,56,26,25,"Revolved Cut"],[573,55,25,29,"Swept Cut"],[573,90,28,28,"Lofted Cut"],[571,126,30,28,"Boundary Cut"],
  [724,56,26,28,"Fillet"],[734,145,9,4,"Fillet ▾"],[778,57,23,27,"Linear Pattern"],[786,145,8,4,"Linear Pattern ▾"],
  [825,55,27,26,"Rib"],[823,90,30,28,"Draft"],[823,126,30,28,"Shell"],[907,55,28,28,"Wrap"],[905,90,30,28,"Intersect"],[905,126,30,28,"Mirror"],
  [1042,56,27,26,"Reference Geometry"],[1052,145,8,5,"Reference Geometry ▾"],[1110,56,28,28,"Curves"],[1121,145,8,4,"Curves ▾"],
  [1271,56,29,27,"Move/Copy Bodies"],[1356,57,24,26,"Combine (disabled)"],[1430,57,28,25,"Fastening Feature"],[1440,145,8,4,"Fastening Feature ▾"],[1491,56,24,27,"Split"],[2384,135,18,12,"Collapse CommandManager"],
  // heads-up view toolbar + document window controls
  [846,198,29,26,"Zoom to Fit"],[881,196,31,31,"Zoom to Area"],[918,197,29,27,"Previous View"],[952,197,31,30,"Section View"],[988,196,32,30,"View Orientation"],[1024,209,8,4,"▾"],
  [1040,197,26,27,"Display Style"],[1074,209,9,4,"▾"],[1088,200,29,23,"Hide/Show Items"],[1124,209,8,4,"▾"],[1136,196,33,30,"Edit Appearance"],[1175,196,29,29,"Apply Scene"],[1209,208,11,5,"▾"],[1226,199,27,24,"View Settings"],[1260,209,8,7,"▾"],
  [1652,169,20,22,"Doc: tile left"],[1688,168,20,23,"Doc: tile right"],[1726,186,17,4,"Doc: minimize"],[1758,170,23,20,"Doc: restore"],[1796,172,18,16,"Doc: close"],
];
const TEXT = [
  [261,31,"File"],[300,31,"Edit"],[341,31,"View"],[392,31,"Insert"],[446,31,"Tools"],[500,31,"Window"],
  [1462,31,"Spline Bushing.SLDPRT","c"],
  [45,102,"Extruded","c"],[45,123.5,"Boss/Base","c"],[127,102,"Revolved","c"],[127,123.5,"Boss/Base","c"],
  [204,73,"Swept Boss/Base"],[204,109,"Lofted Boss/Base"],[204,145,"Boundary Boss/Base"],
  [399,102,"Extruded","c"],[399,123.5,"Cut","c"],[465,102,"Hole","c"],[465,123.5,"Wizard","c"],[531,102,"Revolved","c"],[531,123.5,"Cut","c"],
  [606,73,"Swept Cut"],[606,109,"Lofted Cut"],[606,145,"Boundary Cut"],
  [738,102,"Fillet","c"],[790,102,"Linear","c"],[790,123.5,"Pattern","c"],
  [859,73,"Rib"],[859,109,"Draft"],[859,145,"Shell"],[942,73,"Wrap"],[946,109,"Intersect"],[942,145,"Mirror"],
  [1055,102,"Reference","c"],[1055,123.5,"Geometry","c"],[1124,102,"Curves","c"],[1196,102,"Instant3D","c"],
  [1285,102,"Move/Copy","c"],[1285,123.5,"Bodies","c"],[1368,102,"Combine","c","dis"],[1444,102,"Fastening","c"],[1444,123.5,"Feature","c"],[1503,102,"Split","c"],
  [1848,31,"Search Commands","l","ph"],
];
const HOT = [
  [0,0,2409,48,"zone","Title / menu row · 48 px · bg ≈#f7f7f7 · 1px rule #c2c2c2 below"],
  [0,49,2409,110,"zone","CommandManager · 110 px · bg ≈#f7f7f7 · 1px rule #959396 below"],
  [0,160,985,31,"zone","CommandManager tabs · 31 px · inactive #d0d0d0 · active = bar colour, bold"],
  [840,192,430,38,"zone","Heads-up view toolbar · floats in the graphics area · ~30 px icons, 35–36 px pitch"],
  [0,2,220,44,"grp","Brand: 3DS mark + SOLIDWORKS wordmark + product suffix (red ≈#b83b37 measured)"],
  [252,6,345,36,"grp","Menus · 16.2 px Segoe UI · ~13–15 px gaps between items · pin at end"],
  [632,2,478,44,"grp","Quick Access toolbar · ~28 px icons · 8×5 carets right of dropdown buttons"],
  [1806,4,292,42,"grp","Search Commands · 288×38 box · prompt glyph · magnifier · ▾"],
  [2100,2,309,44,"grp","Account · help · window controls · ~52 px pitch"],
  [0,50,358,108,"grp","Boss/Base group · 2 large + one 3-row stack"],
  [362,50,352,108,"grp","Cut group · 3 large (Hole Wizard is split) + one 3-row stack"],
  [718,50,295,108,"grp","Fillet, pattern, features group · 2 large split + two 3-row stacks"],
  [1017,50,136,108,"grp","Reference Geometry · Curves (both split buttons)"],
  [1157,50,78,108,"grp","Instant3D toggle · icon obscured in the reference by a screen-recorder overlay (UNK)"],
  [1239,50,290,108,"grp","Bodies group · Move/Copy · Combine (disabled) · Fastening ▾ · Split"],
  [6,52,80,104,"","Large button · icon ~28 px centred over a 2-line centred label · baselines 102 / 123.5"],
  [164,52,190,34,"","Stack button · ~28 px icon + left-aligned label · rows at 36 px pitch (baselines 73/109/145)"],
  [440,52,52,104,"","Split button · large button + 10×4 caret centred at y≈145"],
];
