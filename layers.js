var wms_layers = [];

var lyr_Raster_0 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://mapy.geoportal.gov.pl/wss/service/PZGIK/ORTO/WMS/StandardResolution",
                              attributions: ' ',
                              params: {
                                "LAYERS": "Raster",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'Raster',
                            popuplayertitle: 'Raster',
                            type: 'base',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_Raster_0, 0]);
var format_hexagonskopia_1 = new ol.format.GeoJSON();
var features_hexagonskopia_1 = format_hexagonskopia_1.readFeatures(json_hexagonskopia_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_hexagonskopia_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_hexagonskopia_1.addFeatures(features_hexagonskopia_1);
var lyr_hexagonskopia_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_hexagonskopia_1, 
                style: style_hexagonskopia_1,
                popuplayertitle: 'hexagons kopia',
                interactive: true,
    title: 'hexagons kopia<br />\
    <img src="styles/legend/hexagonskopia_1_0.png" /> -100% - -80%<br />\
    <img src="styles/legend/hexagonskopia_1_1.png" /> -79% - -60%<br />\
    <img src="styles/legend/hexagonskopia_1_2.png" /> -59% - -40%<br />\
    <img src="styles/legend/hexagonskopia_1_3.png" /> -39% - -20%<br />\
    <img src="styles/legend/hexagonskopia_1_4.png" /> -19% - 0%<br />\
    <img src="styles/legend/hexagonskopia_1_5.png" /> 1% - 20%<br />\
    <img src="styles/legend/hexagonskopia_1_6.png" /> 21% - 40%<br />\
    <img src="styles/legend/hexagonskopia_1_7.png" /> 41% - 60%<br />\
    <img src="styles/legend/hexagonskopia_1_8.png" /> 61% - 80%<br />\
    <img src="styles/legend/hexagonskopia_1_9.png" /> 81% - 100%<br />' });
var format_hexagons_2 = new ol.format.GeoJSON();
var features_hexagons_2 = format_hexagons_2.readFeatures(json_hexagons_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_hexagons_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_hexagons_2.addFeatures(features_hexagons_2);
var lyr_hexagons_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_hexagons_2, 
                style: style_hexagons_2,
                popuplayertitle: 'hexagons',
                interactive: true,
    title: 'hexagons<br />\
    <img src="styles/legend/hexagons_2_0.png" /> -100% - -80%<br />\
    <img src="styles/legend/hexagons_2_1.png" /> -79% - -60%<br />\
    <img src="styles/legend/hexagons_2_2.png" /> -59% - -40%<br />\
    <img src="styles/legend/hexagons_2_3.png" /> -39% - -20%<br />\
    <img src="styles/legend/hexagons_2_4.png" /> -19% - 0%<br />\
    <img src="styles/legend/hexagons_2_5.png" /> 1% - 20%<br />\
    <img src="styles/legend/hexagons_2_6.png" /> 21% - 40%<br />\
    <img src="styles/legend/hexagons_2_7.png" /> 41% - 60%<br />\
    <img src="styles/legend/hexagons_2_8.png" /> 61% - 80%<br />\
    <img src="styles/legend/hexagons_2_9.png" /> 81% - 100%<br />' });
var format_bug_1940_eksport_3 = new ol.format.GeoJSON();
var features_bug_1940_eksport_3 = format_bug_1940_eksport_3.readFeatures(json_bug_1940_eksport_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_bug_1940_eksport_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_bug_1940_eksport_3.addFeatures(features_bug_1940_eksport_3);
var lyr_bug_1940_eksport_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_bug_1940_eksport_3, 
                style: style_bug_1940_eksport_3,
                popuplayertitle: 'bug_1940_eksport',
                interactive: true,
                title: '<img src="styles/legend/bug_1940_eksport_3.png" /> bug_1940_eksport'
            });
var format_bug_2002_eksport_4 = new ol.format.GeoJSON();
var features_bug_2002_eksport_4 = format_bug_2002_eksport_4.readFeatures(json_bug_2002_eksport_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_bug_2002_eksport_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_bug_2002_eksport_4.addFeatures(features_bug_2002_eksport_4);
var lyr_bug_2002_eksport_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_bug_2002_eksport_4, 
                style: style_bug_2002_eksport_4,
                popuplayertitle: 'bug_2002_eksport',
                interactive: true,
                title: '<img src="styles/legend/bug_2002_eksport_4.png" /> bug_2002_eksport'
            });
var format_bug_2025_eksport_5 = new ol.format.GeoJSON();
var features_bug_2025_eksport_5 = format_bug_2025_eksport_5.readFeatures(json_bug_2025_eksport_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_bug_2025_eksport_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_bug_2025_eksport_5.addFeatures(features_bug_2025_eksport_5);
var lyr_bug_2025_eksport_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_bug_2025_eksport_5, 
                style: style_bug_2025_eksport_5,
                popuplayertitle: 'bug_2025_eksport',
                interactive: true,
                title: '<img src="styles/legend/bug_2025_eksport_5.png" /> bug_2025_eksport'
            });
var format_kiedykolwiek_rzeka_eksport_6 = new ol.format.GeoJSON();
var features_kiedykolwiek_rzeka_eksport_6 = format_kiedykolwiek_rzeka_eksport_6.readFeatures(json_kiedykolwiek_rzeka_eksport_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_kiedykolwiek_rzeka_eksport_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_kiedykolwiek_rzeka_eksport_6.addFeatures(features_kiedykolwiek_rzeka_eksport_6);
var lyr_kiedykolwiek_rzeka_eksport_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_kiedykolwiek_rzeka_eksport_6, 
                style: style_kiedykolwiek_rzeka_eksport_6,
                popuplayertitle: 'kiedykolwiek_rzeka_eksport',
                interactive: true,
                title: '<img src="styles/legend/kiedykolwiek_rzeka_eksport_6.png" /> kiedykolwiek_rzeka_eksport'
            });
var format_zawsze_rzeka_eksport_7 = new ol.format.GeoJSON();
var features_zawsze_rzeka_eksport_7 = format_zawsze_rzeka_eksport_7.readFeatures(json_zawsze_rzeka_eksport_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_zawsze_rzeka_eksport_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_zawsze_rzeka_eksport_7.addFeatures(features_zawsze_rzeka_eksport_7);
var lyr_zawsze_rzeka_eksport_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_zawsze_rzeka_eksport_7, 
                style: style_zawsze_rzeka_eksport_7,
                popuplayertitle: 'zawsze_rzeka_eksport',
                interactive: true,
                title: '<img src="styles/legend/zawsze_rzeka_eksport_7.png" /> zawsze_rzeka_eksport'
            });

lyr_Raster_0.setVisible(true);lyr_hexagonskopia_1.setVisible(true);lyr_hexagons_2.setVisible(true);lyr_bug_1940_eksport_3.setVisible(true);lyr_bug_2002_eksport_4.setVisible(true);lyr_bug_2025_eksport_5.setVisible(true);lyr_kiedykolwiek_rzeka_eksport_6.setVisible(true);lyr_zawsze_rzeka_eksport_7.setVisible(true);
var layersList = [lyr_Raster_0,lyr_hexagonskopia_1,lyr_hexagons_2,lyr_bug_1940_eksport_3,lyr_bug_2002_eksport_4,lyr_bug_2025_eksport_5,lyr_kiedykolwiek_rzeka_eksport_6,lyr_zawsze_rzeka_eksport_7];
lyr_hexagonskopia_1.set('fieldAliases', {'Id': 'Id', 'GRID_ID': 'GRID_ID', 'PERCENTAGE': 'PERCENTAGE', 'PERCENTA_1': 'PERCENTA_1', 'PERCENTA_2': 'PERCENTA_2', 'vmap_wig': 'vmap_wig', 'sent_vmap': 'sent_vmap', });
lyr_hexagons_2.set('fieldAliases', {'Id': 'Id', 'GRID_ID': 'GRID_ID', 'PERCENTAGE': 'PERCENTAGE', 'PERCENTA_1': 'PERCENTA_1', 'PERCENTA_2': 'PERCENTA_2', 'vmap_wig': 'vmap_wig', 'sent_vmap': 'sent_vmap', });
lyr_bug_1940_eksport_3.set('fieldAliases', {'Id': 'Id', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'obwod': 'obwod', 'pole': 'pole', });
lyr_bug_2002_eksport_4.set('fieldAliases', {'DLUG_BRZEG': 'DLUG_BRZEG', 'DLUGOSC': 'DLUGOSC', 'DOKLADNOSC': 'DOKLADNOSC', 'DOSTEPNOSC': 'DOSTEPNOSC', 'GLEBOKOSC': 'GLEBOKOSC', 'ISTNIENIE': 'ISTNIENIE', 'KAT_HYDRO': 'KAT_HYDRO', 'KAT_PLYWU': 'KAT_PLYWU', 'KAT_POJEMN': 'KAT_POJEMN', 'KAT_POLOZ': 'KAT_POLOZ', 'KAT_WODY': 'KAT_WODY', 'NAJW_WYS': 'NAJW_WYS', 'NAZWA': 'NAZWA', 'OBIEKT': 'OBIEKT', 'OPR_UPUST': 'OPR_UPUST', 'OPR_ZBURZ': 'OPR_ZBURZ', 'POCH_HYDRO': 'POCH_HYDRO', 'PRED_PRZEP': 'PRED_PRZEP', 'SREDNIA_GL': 'SREDNIA_GL', 'STAT_EKSPL': 'STAT_EKSPL', 'SZEROKOSC': 'SZEROKOSC', 'TAJNOSC': 'TAJNOSC', 'TYP_AKWED': 'TYP_AKWED', 'TYP_WYBRZ': 'TYP_WYBRZ', 'ZN_ORIENT': 'ZN_ORIENT', 'POWIERZCHN': 'POWIERZCHN', 'ID': 'ID', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_bug_2025_eksport_5.set('fieldAliases', {'Id': 'Id', 'gridcode': 'gridcode', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_kiedykolwiek_rzeka_eksport_6.set('fieldAliases', {'FID_bug_ma': 'FID_bug_ma', 'Id': 'Id', 'FID_Bug_Se': 'FID_Bug_Se', 'Id_1': 'Id_1', 'gridcode': 'gridcode', 'FID_vmap_f': 'FID_vmap_f', 'DLUG_BRZEG': 'DLUG_BRZEG', 'DLUGOSC': 'DLUGOSC', 'DOKLADNOSC': 'DOKLADNOSC', 'DOSTEPNOSC': 'DOSTEPNOSC', 'GLEBOKOSC': 'GLEBOKOSC', 'ISTNIENIE': 'ISTNIENIE', 'KAT_HYDRO': 'KAT_HYDRO', 'KAT_PLYWU': 'KAT_PLYWU', 'KAT_POJEMN': 'KAT_POJEMN', 'KAT_POLOZ': 'KAT_POLOZ', 'KAT_WODY': 'KAT_WODY', 'NAJW_WYS': 'NAJW_WYS', 'NAZWA': 'NAZWA', 'OBIEKT': 'OBIEKT', 'OPR_UPUST': 'OPR_UPUST', 'OPR_ZBURZ': 'OPR_ZBURZ', 'POCH_HYDRO': 'POCH_HYDRO', 'PRED_PRZEP': 'PRED_PRZEP', 'SREDNIA_GL': 'SREDNIA_GL', 'STAT_EKSPL': 'STAT_EKSPL', 'SZEROKOSC': 'SZEROKOSC', 'TAJNOSC': 'TAJNOSC', 'TYP_AKWED': 'TYP_AKWED', 'TYP_WYBRZ': 'TYP_WYBRZ', 'ZN_ORIENT': 'ZN_ORIENT', 'POWIERZCHN': 'POWIERZCHN', 'ID_12': 'ID_12', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_zawsze_rzeka_eksport_7.set('fieldAliases', {'FID_bug_ma': 'FID_bug_ma', 'Id': 'Id', 'FID_vmap_f': 'FID_vmap_f', 'DLUG_BRZEG': 'DLUG_BRZEG', 'DLUGOSC': 'DLUGOSC', 'DOKLADNOSC': 'DOKLADNOSC', 'DOSTEPNOSC': 'DOSTEPNOSC', 'GLEBOKOSC': 'GLEBOKOSC', 'ISTNIENIE': 'ISTNIENIE', 'KAT_HYDRO': 'KAT_HYDRO', 'KAT_PLYWU': 'KAT_PLYWU', 'KAT_POJEMN': 'KAT_POJEMN', 'KAT_POLOZ': 'KAT_POLOZ', 'KAT_WODY': 'KAT_WODY', 'NAJW_WYS': 'NAJW_WYS', 'NAZWA': 'NAZWA', 'OBIEKT': 'OBIEKT', 'OPR_UPUST': 'OPR_UPUST', 'OPR_ZBURZ': 'OPR_ZBURZ', 'POCH_HYDRO': 'POCH_HYDRO', 'PRED_PRZEP': 'PRED_PRZEP', 'SREDNIA_GL': 'SREDNIA_GL', 'STAT_EKSPL': 'STAT_EKSPL', 'SZEROKOSC': 'SZEROKOSC', 'TAJNOSC': 'TAJNOSC', 'TYP_AKWED': 'TYP_AKWED', 'TYP_WYBRZ': 'TYP_WYBRZ', 'ZN_ORIENT': 'ZN_ORIENT', 'POWIERZCHN': 'POWIERZCHN', 'ID_1': 'ID_1', 'FID_Bug_Se': 'FID_Bug_Se', 'Id_12': 'Id_12', 'gridcode': 'gridcode', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_hexagonskopia_1.set('fieldImages', {'Id': 'Range', 'GRID_ID': 'TextEdit', 'PERCENTAGE': 'TextEdit', 'PERCENTA_1': 'TextEdit', 'PERCENTA_2': 'TextEdit', 'vmap_wig': 'TextEdit', 'sent_vmap': 'TextEdit', });
lyr_hexagons_2.set('fieldImages', {'Id': 'Range', 'GRID_ID': 'TextEdit', 'PERCENTAGE': 'TextEdit', 'PERCENTA_1': 'TextEdit', 'PERCENTA_2': 'TextEdit', 'vmap_wig': 'TextEdit', 'sent_vmap': 'TextEdit', });
lyr_bug_1940_eksport_3.set('fieldImages', {'Id': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'obwod': 'TextEdit', 'pole': 'TextEdit', });
lyr_bug_2002_eksport_4.set('fieldImages', {'DLUG_BRZEG': 'TextEdit', 'DLUGOSC': 'TextEdit', 'DOKLADNOSC': 'TextEdit', 'DOSTEPNOSC': 'TextEdit', 'GLEBOKOSC': 'TextEdit', 'ISTNIENIE': 'TextEdit', 'KAT_HYDRO': 'TextEdit', 'KAT_PLYWU': 'TextEdit', 'KAT_POJEMN': 'TextEdit', 'KAT_POLOZ': 'TextEdit', 'KAT_WODY': 'TextEdit', 'NAJW_WYS': 'TextEdit', 'NAZWA': 'TextEdit', 'OBIEKT': 'TextEdit', 'OPR_UPUST': 'TextEdit', 'OPR_ZBURZ': 'TextEdit', 'POCH_HYDRO': 'TextEdit', 'PRED_PRZEP': 'TextEdit', 'SREDNIA_GL': 'TextEdit', 'STAT_EKSPL': 'TextEdit', 'SZEROKOSC': 'TextEdit', 'TAJNOSC': 'TextEdit', 'TYP_AKWED': 'TextEdit', 'TYP_WYBRZ': 'TextEdit', 'ZN_ORIENT': 'TextEdit', 'POWIERZCHN': 'TextEdit', 'ID': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_bug_2025_eksport_5.set('fieldImages', {'Id': 'TextEdit', 'gridcode': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_kiedykolwiek_rzeka_eksport_6.set('fieldImages', {'FID_bug_ma': 'TextEdit', 'Id': 'TextEdit', 'FID_Bug_Se': 'TextEdit', 'Id_1': 'TextEdit', 'gridcode': 'TextEdit', 'FID_vmap_f': 'TextEdit', 'DLUG_BRZEG': 'TextEdit', 'DLUGOSC': 'TextEdit', 'DOKLADNOSC': 'TextEdit', 'DOSTEPNOSC': 'TextEdit', 'GLEBOKOSC': 'TextEdit', 'ISTNIENIE': 'TextEdit', 'KAT_HYDRO': 'TextEdit', 'KAT_PLYWU': 'TextEdit', 'KAT_POJEMN': 'TextEdit', 'KAT_POLOZ': 'TextEdit', 'KAT_WODY': 'TextEdit', 'NAJW_WYS': 'TextEdit', 'NAZWA': 'TextEdit', 'OBIEKT': 'TextEdit', 'OPR_UPUST': 'TextEdit', 'OPR_ZBURZ': 'TextEdit', 'POCH_HYDRO': 'TextEdit', 'PRED_PRZEP': 'TextEdit', 'SREDNIA_GL': 'TextEdit', 'STAT_EKSPL': 'TextEdit', 'SZEROKOSC': 'TextEdit', 'TAJNOSC': 'TextEdit', 'TYP_AKWED': 'TextEdit', 'TYP_WYBRZ': 'TextEdit', 'ZN_ORIENT': 'TextEdit', 'POWIERZCHN': 'TextEdit', 'ID_12': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_zawsze_rzeka_eksport_7.set('fieldImages', {'FID_bug_ma': 'TextEdit', 'Id': 'TextEdit', 'FID_vmap_f': 'TextEdit', 'DLUG_BRZEG': 'TextEdit', 'DLUGOSC': 'TextEdit', 'DOKLADNOSC': 'TextEdit', 'DOSTEPNOSC': 'TextEdit', 'GLEBOKOSC': 'TextEdit', 'ISTNIENIE': 'TextEdit', 'KAT_HYDRO': 'TextEdit', 'KAT_PLYWU': 'TextEdit', 'KAT_POJEMN': 'TextEdit', 'KAT_POLOZ': 'TextEdit', 'KAT_WODY': 'TextEdit', 'NAJW_WYS': 'TextEdit', 'NAZWA': 'TextEdit', 'OBIEKT': 'TextEdit', 'OPR_UPUST': 'TextEdit', 'OPR_ZBURZ': 'TextEdit', 'POCH_HYDRO': 'TextEdit', 'PRED_PRZEP': 'TextEdit', 'SREDNIA_GL': 'TextEdit', 'STAT_EKSPL': 'TextEdit', 'SZEROKOSC': 'TextEdit', 'TAJNOSC': 'TextEdit', 'TYP_AKWED': 'TextEdit', 'TYP_WYBRZ': 'TextEdit', 'ZN_ORIENT': 'TextEdit', 'POWIERZCHN': 'TextEdit', 'ID_1': 'TextEdit', 'FID_Bug_Se': 'TextEdit', 'Id_12': 'TextEdit', 'gridcode': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_hexagonskopia_1.set('fieldLabels', {'Id': 'inline label - always visible', 'GRID_ID': 'inline label - always visible', 'PERCENTAGE': 'inline label - always visible', 'PERCENTA_1': 'inline label - always visible', 'PERCENTA_2': 'inline label - always visible', 'vmap_wig': 'inline label - always visible', 'sent_vmap': 'inline label - always visible', });
lyr_hexagons_2.set('fieldLabels', {'Id': 'inline label - always visible', 'GRID_ID': 'inline label - always visible', 'PERCENTAGE': 'inline label - always visible', 'PERCENTA_1': 'inline label - always visible', 'PERCENTA_2': 'inline label - always visible', 'vmap_wig': 'header label - always visible', 'sent_vmap': 'inline label - always visible', });
lyr_bug_1940_eksport_3.set('fieldLabels', {'Id': 'inline label - always visible', 'Shape_Leng': 'inline label - always visible', 'Shape_Area': 'inline label - always visible', 'obwod': 'inline label - always visible', 'pole': 'inline label - always visible', });
lyr_bug_2002_eksport_4.set('fieldLabels', {'DLUG_BRZEG': 'inline label - always visible', 'DLUGOSC': 'inline label - always visible', 'DOKLADNOSC': 'inline label - always visible', 'DOSTEPNOSC': 'inline label - always visible', 'GLEBOKOSC': 'inline label - always visible', 'ISTNIENIE': 'inline label - always visible', 'KAT_HYDRO': 'inline label - always visible', 'KAT_PLYWU': 'inline label - always visible', 'KAT_POJEMN': 'inline label - always visible', 'KAT_POLOZ': 'inline label - always visible', 'KAT_WODY': 'inline label - always visible', 'NAJW_WYS': 'inline label - always visible', 'NAZWA': 'inline label - always visible', 'OBIEKT': 'inline label - always visible', 'OPR_UPUST': 'inline label - always visible', 'OPR_ZBURZ': 'inline label - always visible', 'POCH_HYDRO': 'inline label - always visible', 'PRED_PRZEP': 'inline label - always visible', 'SREDNIA_GL': 'inline label - always visible', 'STAT_EKSPL': 'inline label - always visible', 'SZEROKOSC': 'inline label - always visible', 'TAJNOSC': 'inline label - always visible', 'TYP_AKWED': 'inline label - always visible', 'TYP_WYBRZ': 'inline label - always visible', 'ZN_ORIENT': 'inline label - always visible', 'POWIERZCHN': 'inline label - always visible', 'ID': 'inline label - always visible', 'Shape_Leng': 'inline label - always visible', 'Shape_Area': 'inline label - always visible', });
lyr_bug_2025_eksport_5.set('fieldLabels', {'Id': 'inline label - always visible', 'gridcode': 'inline label - always visible', 'Shape_Leng': 'inline label - always visible', 'Shape_Area': 'inline label - always visible', });
lyr_kiedykolwiek_rzeka_eksport_6.set('fieldLabels', {'FID_bug_ma': 'inline label - always visible', 'Id': 'inline label - always visible', 'FID_Bug_Se': 'inline label - always visible', 'Id_1': 'inline label - always visible', 'gridcode': 'inline label - always visible', 'FID_vmap_f': 'inline label - always visible', 'DLUG_BRZEG': 'inline label - always visible', 'DLUGOSC': 'inline label - always visible', 'DOKLADNOSC': 'inline label - always visible', 'DOSTEPNOSC': 'inline label - always visible', 'GLEBOKOSC': 'inline label - always visible', 'ISTNIENIE': 'inline label - always visible', 'KAT_HYDRO': 'inline label - always visible', 'KAT_PLYWU': 'inline label - always visible', 'KAT_POJEMN': 'inline label - always visible', 'KAT_POLOZ': 'inline label - always visible', 'KAT_WODY': 'inline label - always visible', 'NAJW_WYS': 'inline label - always visible', 'NAZWA': 'inline label - always visible', 'OBIEKT': 'inline label - always visible', 'OPR_UPUST': 'inline label - always visible', 'OPR_ZBURZ': 'inline label - always visible', 'POCH_HYDRO': 'inline label - always visible', 'PRED_PRZEP': 'inline label - always visible', 'SREDNIA_GL': 'inline label - always visible', 'STAT_EKSPL': 'inline label - always visible', 'SZEROKOSC': 'inline label - always visible', 'TAJNOSC': 'inline label - always visible', 'TYP_AKWED': 'inline label - always visible', 'TYP_WYBRZ': 'inline label - always visible', 'ZN_ORIENT': 'inline label - always visible', 'POWIERZCHN': 'inline label - always visible', 'ID_12': 'inline label - always visible', 'Shape_Leng': 'inline label - always visible', 'Shape_Area': 'inline label - always visible', });
lyr_zawsze_rzeka_eksport_7.set('fieldLabels', {'FID_bug_ma': 'inline label - always visible', 'Id': 'inline label - always visible', 'FID_vmap_f': 'inline label - always visible', 'DLUG_BRZEG': 'inline label - always visible', 'DLUGOSC': 'inline label - always visible', 'DOKLADNOSC': 'inline label - always visible', 'DOSTEPNOSC': 'inline label - always visible', 'GLEBOKOSC': 'inline label - always visible', 'ISTNIENIE': 'inline label - always visible', 'KAT_HYDRO': 'inline label - always visible', 'KAT_PLYWU': 'inline label - always visible', 'KAT_POJEMN': 'inline label - always visible', 'KAT_POLOZ': 'inline label - always visible', 'KAT_WODY': 'inline label - always visible', 'NAJW_WYS': 'inline label - always visible', 'NAZWA': 'inline label - always visible', 'OBIEKT': 'inline label - always visible', 'OPR_UPUST': 'inline label - always visible', 'OPR_ZBURZ': 'inline label - always visible', 'POCH_HYDRO': 'inline label - always visible', 'PRED_PRZEP': 'inline label - always visible', 'SREDNIA_GL': 'inline label - always visible', 'STAT_EKSPL': 'inline label - always visible', 'SZEROKOSC': 'inline label - always visible', 'TAJNOSC': 'inline label - always visible', 'TYP_AKWED': 'inline label - always visible', 'TYP_WYBRZ': 'inline label - always visible', 'ZN_ORIENT': 'inline label - always visible', 'POWIERZCHN': 'inline label - always visible', 'ID_1': 'inline label - always visible', 'FID_Bug_Se': 'inline label - always visible', 'Id_12': 'inline label - always visible', 'gridcode': 'inline label - always visible', 'Shape_Leng': 'inline label - always visible', 'Shape_Area': 'inline label - always visible', });
lyr_zawsze_rzeka_eksport_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});