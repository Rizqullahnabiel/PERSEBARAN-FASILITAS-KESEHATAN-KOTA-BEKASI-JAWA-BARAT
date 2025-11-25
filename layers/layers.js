var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_WilayahPermukiman_1 = new ol.format.GeoJSON();
var features_WilayahPermukiman_1 = format_WilayahPermukiman_1.readFeatures(json_WilayahPermukiman_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_WilayahPermukiman_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_WilayahPermukiman_1.addFeatures(features_WilayahPermukiman_1);
var lyr_WilayahPermukiman_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_WilayahPermukiman_1, 
                style: style_WilayahPermukiman_1,
                popuplayertitle: 'Wilayah Permukiman',
                interactive: true,
                title: '<img src="styles/legend/WilayahPermukiman_1.png" /> Wilayah Permukiman'
            });
var format_BatasAdministrasiKelurahan_2 = new ol.format.GeoJSON();
var features_BatasAdministrasiKelurahan_2 = format_BatasAdministrasiKelurahan_2.readFeatures(json_BatasAdministrasiKelurahan_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasAdministrasiKelurahan_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasAdministrasiKelurahan_2.addFeatures(features_BatasAdministrasiKelurahan_2);
var lyr_BatasAdministrasiKelurahan_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasAdministrasiKelurahan_2, 
                style: style_BatasAdministrasiKelurahan_2,
                popuplayertitle: 'Batas Administrasi Kelurahan',
                interactive: true,
                title: '<img src="styles/legend/BatasAdministrasiKelurahan_2.png" /> Batas Administrasi Kelurahan'
            });
var format_Jalan_3 = new ol.format.GeoJSON();
var features_Jalan_3 = format_Jalan_3.readFeatures(json_Jalan_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Jalan_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Jalan_3.addFeatures(features_Jalan_3);
var lyr_Jalan_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Jalan_3, 
                style: style_Jalan_3,
                popuplayertitle: 'Jalan',
                interactive: true,
                title: '<img src="styles/legend/Jalan_3.png" /> Jalan'
            });
var format_FasilitasKesehatan_4 = new ol.format.GeoJSON();
var features_FasilitasKesehatan_4 = format_FasilitasKesehatan_4.readFeatures(json_FasilitasKesehatan_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_FasilitasKesehatan_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_FasilitasKesehatan_4.addFeatures(features_FasilitasKesehatan_4);
var lyr_FasilitasKesehatan_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_FasilitasKesehatan_4, 
                style: style_FasilitasKesehatan_4,
                popuplayertitle: 'Fasilitas Kesehatan',
                interactive: true,
                title: '<img src="styles/legend/FasilitasKesehatan_4.png" /> Fasilitas Kesehatan'
            });

lyr_OSMStandard_0.setVisible(true);lyr_WilayahPermukiman_1.setVisible(true);lyr_BatasAdministrasiKelurahan_2.setVisible(true);lyr_Jalan_3.setVisible(true);lyr_FasilitasKesehatan_4.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_WilayahPermukiman_1,lyr_BatasAdministrasiKelurahan_2,lyr_Jalan_3,lyr_FasilitasKesehatan_4];
lyr_WilayahPermukiman_1.set('fieldAliases', {'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_BatasAdministrasiKelurahan_2.set('fieldAliases', {'KDPPUM': 'KDPPUM', 'NAMOBJ': 'NAMOBJ', 'REMARK': 'REMARK', 'KDPBPS': 'KDPBPS', 'FCODE': 'FCODE', 'LUASWH': 'LUASWH', 'UUPP': 'UUPP', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDBBPS': 'KDBBPS', 'KDBPUM': 'KDBPUM', 'WADMKD': 'WADMKD', 'WIADKD': 'WIADKD', 'WADMKC': 'WADMKC', 'WIADKC': 'WIADKC', 'WADMKK': 'WADMKK', 'WIADKK': 'WIADKK', 'WADMPR': 'WADMPR', 'WIADPR': 'WIADPR', 'TIPADM': 'TIPADM', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_Jalan_3.set('fieldAliases', {'NAMRJL': 'NAMRJL', 'KONRJL': 'KONRJL', 'MATRJL': 'MATRJL', 'FGSRJL': 'FGSRJL', 'UTKRJL': 'UTKRJL', 'TOLRJL': 'TOLRJL', 'WLYRJL': 'WLYRJL', 'AUTRJL': 'AUTRJL', 'KLSRJL': 'KLSRJL', 'SPCRJL': 'SPCRJL', 'JPARJL': 'JPARJL', 'ARHRJL': 'ARHRJL', 'STARJL': 'STARJL', 'KLLRJL': 'KLLRJL', 'MEDRJL': 'MEDRJL', 'LOCRJL': 'LOCRJL', 'JARRJL': 'JARRJL', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'SHAPE_Leng': 'SHAPE_Leng', });
lyr_FasilitasKesehatan_4.set('fieldAliases', {'NAMOBJ': 'NAMOBJ', 'LUAS': 'LUAS', 'REMARK': 'REMARK', 'TIPSHT': 'TIPSHT', 'FCODE': 'FCODE', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'FSKADD': 'FSKADD', });
lyr_WilayahPermukiman_1.set('fieldImages', {'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_BatasAdministrasiKelurahan_2.set('fieldImages', {'KDPPUM': 'TextEdit', 'NAMOBJ': 'TextEdit', 'REMARK': 'TextEdit', 'KDPBPS': 'TextEdit', 'FCODE': 'TextEdit', 'LUASWH': 'TextEdit', 'UUPP': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDBPUM': 'TextEdit', 'WADMKD': 'TextEdit', 'WIADKD': 'TextEdit', 'WADMKC': 'TextEdit', 'WIADKC': 'TextEdit', 'WADMKK': 'TextEdit', 'WIADKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADPR': 'TextEdit', 'TIPADM': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_Jalan_3.set('fieldImages', {'NAMRJL': 'TextEdit', 'KONRJL': 'TextEdit', 'MATRJL': 'TextEdit', 'FGSRJL': 'TextEdit', 'UTKRJL': 'TextEdit', 'TOLRJL': 'TextEdit', 'WLYRJL': 'TextEdit', 'AUTRJL': 'TextEdit', 'KLSRJL': 'TextEdit', 'SPCRJL': 'TextEdit', 'JPARJL': 'TextEdit', 'ARHRJL': 'TextEdit', 'STARJL': 'TextEdit', 'KLLRJL': 'TextEdit', 'MEDRJL': 'TextEdit', 'LOCRJL': 'TextEdit', 'JARRJL': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'SHAPE_Leng': 'TextEdit', });
lyr_FasilitasKesehatan_4.set('fieldImages', {'NAMOBJ': 'TextEdit', 'LUAS': 'TextEdit', 'REMARK': 'TextEdit', 'TIPSHT': 'TextEdit', 'FCODE': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'FSKADD': 'TextEdit', });
lyr_WilayahPermukiman_1.set('fieldLabels', {'NAMOBJ': 'inline label - visible with data', 'FCODE': 'inline label - visible with data', 'REMARK': 'inline label - visible with data', 'SRS_ID': 'inline label - visible with data', 'LCODE': 'inline label - visible with data', 'METADATA': 'inline label - visible with data', 'SHAPE_Leng': 'inline label - visible with data', 'SHAPE_Area': 'inline label - visible with data', });
lyr_BatasAdministrasiKelurahan_2.set('fieldLabels', {'KDPPUM': 'inline label - visible with data', 'NAMOBJ': 'inline label - visible with data', 'REMARK': 'inline label - visible with data', 'KDPBPS': 'inline label - visible with data', 'FCODE': 'inline label - visible with data', 'LUASWH': 'inline label - visible with data', 'UUPP': 'inline label - visible with data', 'SRS_ID': 'inline label - visible with data', 'LCODE': 'inline label - visible with data', 'METADATA': 'inline label - visible with data', 'KDEBPS': 'inline label - visible with data', 'KDEPUM': 'inline label - visible with data', 'KDCBPS': 'inline label - visible with data', 'KDCPUM': 'inline label - visible with data', 'KDBBPS': 'inline label - visible with data', 'KDBPUM': 'inline label - visible with data', 'WADMKD': 'inline label - visible with data', 'WIADKD': 'inline label - visible with data', 'WADMKC': 'inline label - visible with data', 'WIADKC': 'inline label - visible with data', 'WADMKK': 'inline label - visible with data', 'WIADKK': 'inline label - visible with data', 'WADMPR': 'inline label - visible with data', 'WIADPR': 'inline label - visible with data', 'TIPADM': 'inline label - visible with data', 'SHAPE_Leng': 'inline label - visible with data', 'SHAPE_Area': 'inline label - visible with data', });
lyr_Jalan_3.set('fieldLabels', {'NAMRJL': 'inline label - visible with data', 'KONRJL': 'inline label - visible with data', 'MATRJL': 'inline label - visible with data', 'FGSRJL': 'inline label - visible with data', 'UTKRJL': 'inline label - visible with data', 'TOLRJL': 'inline label - visible with data', 'WLYRJL': 'inline label - visible with data', 'AUTRJL': 'inline label - visible with data', 'KLSRJL': 'inline label - visible with data', 'SPCRJL': 'inline label - visible with data', 'JPARJL': 'inline label - visible with data', 'ARHRJL': 'inline label - visible with data', 'STARJL': 'inline label - visible with data', 'KLLRJL': 'inline label - visible with data', 'MEDRJL': 'inline label - visible with data', 'LOCRJL': 'inline label - visible with data', 'JARRJL': 'inline label - visible with data', 'FCODE': 'inline label - visible with data', 'REMARK': 'inline label - visible with data', 'SRS_ID': 'inline label - visible with data', 'LCODE': 'inline label - visible with data', 'METADATA': 'inline label - visible with data', 'SHAPE_Leng': 'inline label - visible with data', });
lyr_FasilitasKesehatan_4.set('fieldLabels', {'NAMOBJ': 'inline label - visible with data', 'LUAS': 'inline label - visible with data', 'REMARK': 'inline label - visible with data', 'TIPSHT': 'inline label - visible with data', 'FCODE': 'inline label - visible with data', 'SRS_ID': 'inline label - visible with data', 'LCODE': 'inline label - visible with data', 'METADATA': 'inline label - visible with data', 'FSKADD': 'inline label - visible with data', });
lyr_FasilitasKesehatan_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});