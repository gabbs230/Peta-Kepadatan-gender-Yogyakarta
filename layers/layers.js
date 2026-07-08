var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Peta_Jumlah_Penduduk_1 = new ol.format.GeoJSON();
var features_Peta_Jumlah_Penduduk_1 = format_Peta_Jumlah_Penduduk_1.readFeatures(json_Peta_Jumlah_Penduduk_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Peta_Jumlah_Penduduk_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Peta_Jumlah_Penduduk_1.addFeatures(features_Peta_Jumlah_Penduduk_1);
var lyr_Peta_Jumlah_Penduduk_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Peta_Jumlah_Penduduk_1, 
                style: style_Peta_Jumlah_Penduduk_1,
                popuplayertitle: 'Peta_Jumlah_Penduduk',
                interactive: true,
    title: 'Peta_Jumlah_Penduduk<br />\
    <img src="styles/legend/Peta_Jumlah_Penduduk_1_0.png" /> (Laki-Laki) 16082 - 27268<br />\
    <img src="styles/legend/Peta_Jumlah_Penduduk_1_1.png" /> (Peremuan) 27268 - 38175<br />\
    <img src="styles/legend/Peta_Jumlah_Penduduk_1_2.png" /> (Jumlah) 38175 - 69875<br />' });

lyr_OpenStreetMap_0.setVisible(true);lyr_Peta_Jumlah_Penduduk_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_Peta_Jumlah_Penduduk_1];
lyr_Peta_Jumlah_Penduduk_1.set('fieldAliases', {'WADMKC': 'WADMKC', 'Peta_pendu': 'Laki-Laki (per km2)', 'Peta_pen_1': 'Perempuan (per km2)', 'Peta_pen_2': 'Jumlah (per km2)', });
lyr_Peta_Jumlah_Penduduk_1.set('fieldImages', {'WADMKC': 'TextEdit', 'Peta_pendu': 'TextEdit', 'Peta_pen_1': 'TextEdit', 'Peta_pen_2': 'TextEdit', });
lyr_Peta_Jumlah_Penduduk_1.set('fieldLabels', {'WADMKC': 'inline label - always visible', 'Peta_pendu': 'inline label - always visible', 'Peta_pen_1': 'inline label - always visible', 'Peta_pen_2': 'inline label - always visible', });
lyr_Peta_Jumlah_Penduduk_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});