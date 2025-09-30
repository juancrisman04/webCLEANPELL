// JAVASCRIPT DE LA PÁGINA PRODUCTOS CON BARRA LATERAL - JS

// Datos de productos detallados
const productData = {

    // ELITE PAPEL HIGIENICO

    'elite-Papel Higienico SH Plus': {
        title: "PAPEL HIGIENICO SH PLUS",
        image: "img/Papel Higienico SH Plus.png",
        description: "Breve Descripción?",
        features: [
            "COLOR: Blanco",
            "DIMENSIONES: 300mm x 95mm",
            "MEDIDAS DE BULTO/CAJA: 340mm x 170mm x 190mm",
            "PAQUETES POR BULTO/CAJA: 1",
            "UNIDADES POR PAQUETE: 4",
            "TIPO DE HOJA: Simple",
            "MATERIAL: Puro Papel Tissue",
        ],
        brand: "Elite",
        category: "Papel Higienico Alto Metraje"
    },

    'elite-Papel Higienico Elite Rollo SH Classic': {
        title: "PAPEL HIGIENICO ELITE ROLLO SH CLASSIC",
        image: "img/Papel higienico Elite Rollo SH Classic.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Natural",
            "DIMENSIONES: 500m x 95mm",
            "MEDIDAS DE BULTO/CAJA: 470mm x 235mm x 190mm",
            "PAQUETES POR BULTO/CAJA: 1",
            "UNIDADES POR PAQUETE: 4",
            "TIPO DE HOJA: Simple",
            "MATERIAL: Fibras recicladas",
        ],
        brand: "Elite",
        category: "Papel Higienico Alto Metraje"
    },


    'elite-Papel Higienico Elite Rollo SH Plus 300': {
        title: "PAPEL HIGIENICO ELITE ROLLO SH PLUS 300",
        image: "img/Papel higienico Elite Rollo SH Plus 300.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "DIMENSIONES: 300mm x 95mm",
            "MEDIDAS DE BULTO/CAJA: 360mm x 180mm x 190mm",
            "PAQUETES POR BULTO/CAJA: 1",
            "UNIDADES POR PAQUETE: 4",
            "TIPO DE HOJA: Simple",
            "MATERIAL: Puro Papel Tissue",
        ],
        brand: "Elite",
        category: "Papel Higienico Alto Metraje"
    },

    'elite-Papel Higienico Elite Rollo SH Plus 500': {
        title: "PAPEL HIGIENICO ELITE ROLLO SH PLUS 500",
        image: "img/Papel higienico Elite Rollo SH Plus 500.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Natural",
            "DIMENSIONES: 500m x 95mm",
            "MEDIDAS DE BULTO/CAJA: 470mm x 235mm x 190mm",
            "PAQUETES POR BULTO/CAJA: 1",
            "UNIDADES POR PAQUETE: 4",
            "TIPO DE HOJA: Simple",
            "MATERIAL: Fibras recicladas",
        ],
        brand: "Elite",
        category: "Papel Higienico Alto Metraje"
    },

    'elite-Papel Higienico Elite Rollo SH Plus': {
        title: "PAPEL HIGIENICO ELITE ROLLO SH PLUS",
        image: "img/papel higienico elite rollo sh plus.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Extra Blanco",
            "DIMENSIONES: 50m x 100mm",
            "MEDIDAS DE BULTO/CAJA: 636mm x 424mm x 200mm",
            "PAQUETES POR BULTO/CAJA: 12",
            "UNIDADES POR PAQUETE: 4",
            "TIPO DE HOJA: Simple",
            "MATERIAL: Puro Papel Tissue",
        ],
        brand: "Elite",
        category: "Papel Higienico Bajo Metraje"
    },

    'elite-Papel Higienico Elite SH Plus': {
        title: "PAPEL HIGIENICO ELITE SH PLUS",
        image: "img/papel higienico elite sh plus.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Extra Blanco",
            "DIMENSIONES: 100m x 100mm",
            "MEDIDAS DE BULTO/CAJA: 570mm x 456mm x 200mm",
            "PAQUETES POR BULTO/CAJA: 10",
            "UNIDADES POR PAQUETE: 4",
            "TIPO DE HOJA: Simple",
            "MATERIAL: Puro Papel Tissue",
        ],
        brand: "Elite",
        category: "Papel Higienico Bajo Metraje"
    },

    'elite-Papel Higienico Elite DH Excellence': {
        title: "PAPEL HIGIENICO ELITE ROLLO SH PLUS",
        image: "img/papel higienico elite dh excellence.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Extra Blanco",
            "DIMENSIONES: 30m x 100mm",
            "MEDIDAS DE BULTO/CAJA: 570mm x 456mm x 200mm",
            "PAQUETES POR BULTO/CAJA: 10",
            "UNIDADES POR PAQUETE: 4",
            "TIPO DE HOJA: Doble",
            "MATERIAL: Puro Papel Tissue",
        ],
        brand: "Elite",
        category: "Papel Higienico Bajo Metraje"
    },

    'elite-Papel Higienico Interfoliado Doble Hoja': {
        title: "PAPEL HIGIENICO INTERFOLIADO DOBLE HOJA",
        image: "img/papel higienico interfoliado doble hoja.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Extra Blanco",
            "DIMENSIONES: 9,4cm x 21cm",
            "MEDIDAS DE BULTO/CAJA: 687mm x 390mm x 220mm",
            "PAQUETES POR BULTO/CAJA: 48",
            "UNIDADES POR PAQUETE: 48",
            "TIPO DE HOJA: 250",
        ],
        brand: "Elite",
        category: "Papel Higienico Bajo Metraje"
    },

    // ELITE TOALLAS DE PAPEL

    'elite-Toalla Elite DH Excellence': {
        title: "TOALLA ELITE DH EXCELLENCE",
        image: "img/toalla elite dh excellence.png",
        description: "breve Descripción?",
        features: [
            "COLOR: .",
            "DIMENSIONES: .",
            "MEDIDAS DE BULTO/CAJA: .",
            "PAQUETES POR BULTO/CAJA: .",
            "UNIDADES POR PAQUETE: .",
            "TIPO DE HOJA: .",
        ],
        brand: "Elite",
        category: "Toallas De Papel En Rollo"
    },

    'elite-Toalla Elite Rollo SH Plus': {
        title: "TOALLA ELITE ROLLO SH PLUS",
        image: "img/toalla elite rollo sh plus.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Natural",
            "DIMENSIONES: 300m x 190mm",
            "MEDIDAS DE BULTO/CAJA: 390mm x 195mm x 190mm",
            "PAQUETES POR BULTO/CAJA: 1",
            "UNIDADES POR PAQUETE: 2",
            "TIPO DE HOJA: Simple",
            "MATERIAL: Fibras recicladas",           
        ],
        brand: "Elite",
        category: "Toallas De Papel En Rollo"
    },

    'elite-Toalla Elite SH Plus': {
        title: "TOALLA ELITE SH PLUS",
        image: "img/toalla elite sh plus.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "DIMENSIONES: 300m x 190mm",
            "MEDIDAS DE BULTO/CAJA: 370mm x 185mm x 190mm",
            "PAQUETES POR BULTO/CAJA: 1",
            "UNIDADES POR PAQUETE: 2",
            "TIPO DE HOJA: Simple",
            "MATERIAL: Puro Papel Tissue",    
        ],
        brand: "Elite",
        category: "Toallas De Papel En Rollo"
    },

    'elite-Toallas De Papel Intercaladas Una Hoja': {
        title: "TOALLAS DE PAPEL INTERCALADAS UNA HOJA",
        image: "img/toalla de papel intercaladas una hoja.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 225mm x 315mm x 500",
            "PAQUETES POR BULTO/CAJA: 10",
            "UNIDADES POR PAQUETE: 250",
        ],
        brand: "Elite",
        category: "Toallas De Papel Intercaladas"
    },

    'elite-Toalla De Papel Elite HC Excellence': {
        title: "TOALLA DE PAPEL ELITE HC EXCELLENCE",
        image: "img/toalla de papel elite hc excellence.png",
        description: "breve Descripción?",
        features: [
            "COLOR: .",
            "DIMENSIONES: .",
            "MEDIDAS DE BULTO/CAJA: .",
            "PAQUETES POR BULTO/CAJA: .",
            "UNIDADES POR PAQUETE: .",
            "TIPO DE HOJA: .",
        ],
        brand: "Elite",
        category: "Toallas De Papel Intercaladas"
    },


    'elite-Toallas De Papel Intercaladas Elite SH Plus': {
        title: "TOALLAS DE PAPEL INTERCALADAS ELITE SH PLUS",
        image: "img/toallas intercaladas elite sh plus.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 343mm x 333mm x 200mm",
            "PAQUETES POR BULTO/CAJA: 10",
            "UNIDADES POR PAQUETE: 250",
            "MATERIAL: Puro Papel Tissue", 
        ],
        brand: "Elite",
        category: "Toallas De Papel Intercaladas"
    },

    'elite-Toallas De Papel Dobladas Una Hoja': {
        title: "TOALLAS DE PAPEL DOBLADAS UNA HOJA",
        image: "img/toallas de papel dobladas una hoja.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Extra Blanco",
            "PAQUETES POR BULTO/CAJA: 45",
            "UNIDADES POR PAQUETE: 10",
            "TIPO DE HOJA: 250",
            "DIMENSIONES DE LA HOJA: 184,2 x 210 mm", 
            "MATERIAL: Celulosa + Fibras Recicladas", 
        ],
        brand: "Elite",
        category: "Toallas De Papel Intercaladas"
    },

    // ELITE ROLLOS Y BOBINAS

    'elite-Rollos De Cocina Doble Hoja': {
        title: "ROLLOS DE COCINA DOBLE HOJA",
        image: "img/Rollos De Cocina Doble Hoja.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Extra Blanco",
            "DIMENSIONES: 20m x 220mm",
        ],
        brand: "Elite",
        category: "Rollos Y Bobinas"
    },

    'elite-Rollos Multiuso Doble Hoja': {
        title: "ROLLOS MULTIUSO DOBLE HOJA",
        image: "img/Rollo Multiuso Doble Hoja.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Extra Blanco",
            "DIMENSIONES: 20m x 220mm",
        ],
        brand: "Elite",
        category: "Rollos Y Bobinas"
    },

    'elite-Bobina Elite DH Excellence': {
        title: "BOBINA ELITE DH EXCELLENCE",
        image: "img/Bobina Elite DH Excellence.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Extra Blanco",
            "DIMENSIONES: 200m x 190mm",
        ],
        brand: "Elite",
        category: "Rollos Y Bobinas"
    },

    'elite-Bobina Elite DH Plus': {
        title: "BOBINA ELITE DH PLUS",
        image: "img/Bobina Elite DH Plus.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Extra Blanco",
            "DIMENSIONES: 400m x 240mm",
            "MEDIDAS DE BULTO/CAJA: 470mm x 235mm x 240mm",
            "PAQUETES POR BULTO/CAJA: 1",
            "UNIDADES POR PAQUETE: 2",
            "TIPO DE HOJA: 2",
            "MATERIAL: Puro Papel Tissue",
            
        ],
        brand: "Elite",
        category: "Rollos Y Bobinas"
    },

    // ELITE SERVILLETAS

    'elite-Servilletas Interfoliadas': {
        title: "SERVILLETAS INTERFOLIADAS",
        image: "img/Servilletas Interfoliadas.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Extra Blanco",
            "MEDIDAS DE BULTO/CAJA: 390mm x 225mm x 500mm",
            "PAQUETES POR BULTO/CAJA: 16",
            "UNIDADES POR PAQUETE: 50",
            "TIPO DE HOJA: 1",
            "MATERIAL: Puro Papel Tissue",
        ],
        brand: "Elite",
        category: "Servilletas"
    },

    'elite-Servilletas Fast Food Una Hoja': {
        title: "SERVILLETAS FAST FOOD UNA HOJA",
        image: "img/Servilletas Fast Food Una Hoja.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Extra Blanco",
            "MEDIDAS DE BULTO/CAJA: 390mm x 225mm x 500mm",
            "PAQUETES POR BULTO/CAJA: 16",
            "UNIDADES POR PAQUETE: 50",
            "TIPO DE HOJA: 1",
            "MATERIAL: Puro Papel Tissue",
        ],
        brand: "Elite",
        category: "Servilletas"
    },

    'elite-Servilletas Hoja Simple': {
        title: "SERVILLETAS HOJA SIMPLE",
        image: "img/Servilletas Hoja Simple.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Extra Blanco",
            "DIMENSIONES: 33cmx30cm",
            "MEDIDAS DE BULTO/CAJA: 541 x 316 x 168mm",
            "PAQUETES POR BULTO/CAJA: 5",
            "UNIDADES POR PAQUETE: 200",
            "TIPO DE HOJA: 1",
            "MATERIAL: Puro Papel Tissue",
        ],
        brand: "Elite",
        category: "Servilletas"
    },

    // ELITE PAÑOS DE LIMPIEZA

    'elite-Paños De Limpieza Max50': {
        title: "PAÑOS DE LIMPIEZA MAX50",
        image: "img/Paños De Limpieza Max50.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Extra Blanco",
            "DIMENSIONES: 33cmx30cm",
            "MEDIDAS DE BULTO/CAJA: 541 x 316 x 168mm",
            "PAQUETES POR BULTO/CAJA: 5",
            "UNIDADES POR PAQUETE: 200",
            "TIPO DE HOJA: 1",
            "MATERIAL: Puro Papel Tissue",
        ],
        brand: "Elite",
        category: "Paños De Limpieza"
    },

    'elite-Paños De Limpieza Max60 50 Paños': {
        title: "PAÑOS DE LIMPIEZA MAX60 50 PAÑOS",
        image: "img/Paños De Limpieza Max60 50 Paños.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Extra Blanco",
            "DIMENSIONES: 33cmx30cm",
            "MEDIDAS DE BULTO/CAJA: 541 x 316 x 168mm",
            "PAQUETES POR BULTO/CAJA: 5",
            "UNIDADES POR PAQUETE: 200",
            "TIPO DE HOJA: 1",
            "MATERIAL: Puro Papel Tissue",
        ],
        brand: "Elite",
        category: "Paños De Limpieza"
    },

    'elite-Paños De Limpieza Max60 890 Paños': {
        title: "PAÑOS DE LIMPIEZA MAX60 890 PAÑOS",
        image: "img/Paños De Limpieza Max60 890 Paños.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Extra Blanco",
            "DIMENSIONES: 33cmx30cm",
            "MEDIDAS DE BULTO/CAJA: 541 x 316 x 168mm",
            "PAQUETES POR BULTO/CAJA: 5",
            "UNIDADES POR PAQUETE: 200",
            "TIPO DE HOJA: 1",
            "MATERIAL: Puro Papel Tissue",
        ],
        brand: "Elite",
        category: "Paños De Limpieza"
    },

    'elite-Paños De Limpieza Max70 88 Paños': {
        title: "PAÑOS DE LIMPIEZA MAX70 88 PAÑOS",
        image: "img/Paños De Limpieza Max70 88 Paños.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Extra Blanco",
            "DIMENSIONES: Rollo 36,52M x 0,28M",
            "MEDIDAS DE BULTO/CAJA: 310mm x 410mm x 290mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "UNIDADES POR PAQUETE: 88 Paños",
            "DIMENSIONES DE LA HOJA: 41,5CM x 28CM",
        ],
        brand: "Elite",
        category: "Paños De Limpieza"
    },

    'elite-Paños De Limpieza Max70 750 Paños': {
        title: "PAÑOS DE LIMPIEZA MAX70 750 PAÑOS",
        image: "img/Paños De Limpieza Max70 750 Paños.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Extra Blanco",
            "DIMENSIONES: 33cmx30cm",
            "MEDIDAS DE BULTO/CAJA: 541 x 316 x 168mm",
            "PAQUETES POR BULTO/CAJA: 5",
            "UNIDADES POR PAQUETE: 200",
            "TIPO DE HOJA: 1",
            "MATERIAL: Puro Papel Tissue",
        ],
        brand: "Elite",
        category: "Paños De Limpieza"
    },

    'elite-Paños De Limpieza Max80': {
        title: "PAÑOS DE LIMPIEZA MAX80",
        image: "img/Paños De Limpieza Max80.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Extra Blanco",
            "DIMENSIONES: 33cmx30cm",
            "MEDIDAS DE BULTO/CAJA: 541 x 316 x 168mm",
            "PAQUETES POR BULTO/CAJA: 5",
            "UNIDADES POR PAQUETE: 200",
            "TIPO DE HOJA: 1",
            "MATERIAL: Puro Papel Tissue",
        ],
        brand: "Elite",
        category: "Paños De Limpieza"
    },

    // ELITE JABONES Y ALCOHOLES

    'elite-Jabon Liquido Glicerina': {
        title: "JABON LÍQUIDO GLICERINA",
        image: "img/Jabon Liquido Glicerina.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Extra Blanco",
            "DIMENSIONES: 33cmx30cm",
            "MEDIDAS DE BULTO/CAJA: 541 x 316 x 168mm",
            "PAQUETES POR BULTO/CAJA: 5",
            "UNIDADES POR PAQUETE: 200",
            "TIPO DE HOJA: 1",
            "MATERIAL: Puro Papel Tissue",
        ],
        brand: "Elite",
        category: "Jabones Y Alcoholes"
    },

    'elite-Jabon Liquido Antibacterial Multiflex': {
        title: "JABON ANTIBACTERIAL MULTIFLEX",
        image: "img/Jabon Liquido Antibacterial Multiflex.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Extra Blanco",
            "DIMENSIONES: 33cmx30cm",
            "MEDIDAS DE BULTO/CAJA: 541 x 316 x 168mm",
            "PAQUETES POR BULTO/CAJA: 5",
            "UNIDADES POR PAQUETE: 200",
            "TIPO DE HOJA: 1",
            "MATERIAL: Puro Papel Tissue",
        ],
        brand: "Elite",
        category: "Jabones Y Alcoholes"
    },

    'elite-Jabon Liquido Glicerina Multiflex': {
        title: "JABON LÍQUIDO GLICERINA MULTIFLEX",
        image: "img/Jabon Liquido Glicerina Multiflex.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Azul",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 1000",
        ],
        brand: "Elite",
        category: "Jabones Y Alcoholes"
    },

    'elite-Jabon Spray Multiflex': {
        title: "JABON SPRAY MULTIFLEX",
        image: "img/Jabon Spray Multiflex.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Natural",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 1500",
        ],
        brand: "Elite",
        category: "Jabones Y Alcoholes"
    },

    'elite-Alcohol En Gel Multiflex': {
        title: "ALCOHOL EN GEL MULTIFLEX",
        image: "img/Alcohol En Gel Multiflex.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Natural",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 1000",
        ],
        brand: "Elite",
        category: "Jabones Y Alcoholes"
    },

    'elite-Jabon Espuma Multiflex': {
        title: "JABON ESPUMA MULTIFLEX",
        image: "img/Jabon Espuma Multiflex.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Elite",
        category: "Jabones Y Alcoholes"
    },

    // ELITE DISPENSADORES

    'elite-Dispensadores Jabon Alcohol Multiflex Jabon Granel': {
        title: "DISPENSADOR JABON ALCOHOL MULTIFLEX JABON GRANEL",
        image: "img/Jabon Alcohol Multiflex Jabon Granel.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Elite",
        category: "Dispensadores"
    },

    'elite-Dispensadores Jabon Alcohol Multiflex': {
        title: "DISPENSADOR JABON ALCOHOL MULTIFLEX",
        image: "img/Jabon Alcohol Multiflex.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "DIMENSIONES: 150 largo x 110 ancho x 300 alto",
            "MATERIAL: Plástico",
            "TIPO DE FIJACIÓN AL MURO: Tarugos y Tornillos",
            "TORNILLOS ADHERENCIA AL MURO: 4",
            "CARGAS DENTRO DEL DISPENSADOR: 1",
        ],
        brand: "Elite",
        category: "Dispensadores"
    },

    'elite-Dispensadores Papel Higienico Jumbo': {
        title: "DISPENSADOR PAPEL HIGIENICO JUMBO",
        image: "img/Papel Higienico Jumbo.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco, Negro, Plateado",
            "DIMENSIONES: 325 largo x 140 ancho x 296 alto",
            "MATERIAL: Plástico",
            "TIPO DE FIJACIÓN AL MURO: Tarugos y Tornillos",
            "TORNILLOS ADHERENCIA AL MURO: 4",
            "CARGAS DENTRO DEL DISPENSADOR: 1",
        ],
        brand: "Elite",
        category: "Dispensadores"
    },

    'elite-Dispensadores Papel Higienico Intercalado': {
        title: "DISPENSADOR PAPEL HIGIENICO INTERCALADO",
        image: "img/Papel Higienico Intercalado.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco, Negro",
            "DIMENSIONES: 165 largo x 130 ancho x 375 alto",
            "MATERIAL: Plástico",
            "TIPO DE FIJACIÓN AL MURO: Tarugos y Tornillos",
            "TORNILLOS ADHERENCIA AL MURO: 4",
            "CARGAS DENTRO DEL DISPENSADOR: 1",
        ],
        brand: "Elite",
        category: "Dispensadores"
    },

    'elite-Dispensadores Toallas Dobladas Intercaladas': {
        title: "DISPENSADOR TOALLAS DOBLADAS INTERCALADAS",
        image: "img/Toallas Dobladas Intercaladas.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco, Negro, Plateado",
            "DIMENSIONES: 297 largo x 125 ancho x 360 alto",
            "MATERIAL: Plástico",
            "TIPO DE FIJACIÓN AL MURO: Tarugos y Tornillos",
            "TORNILLOS ADHERENCIA AL MURO: 4",
            "CARGAS DENTRO DEL DISPENSADOR: 1",
        ],
        brand: "Elite",
        category: "Dispensadores"
    },

    'elite-Dispensadores Toalla Jumbo Autocorte Non-Touch': {
        title: "DISPENSADOR TOALLA JUMBO AUTOCORTE NON-TOUCH",
        image: "img/Toalla Jumbo Autocorte Non-Touch.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco, Negro, Plateado",
            "DIMENSIONES: 410 largo x 236 ancho x 315 alto",
            "MATERIAL: Plástico",
            "TIPO DE FIJACIÓN AL MURO: Tarugos y Tornillos",
            "TORNILLOS ADHERENCIA AL MURO: 4",
            "CARGAS DENTRO DEL DISPENSADOR: 1",
        ],
        brand: "Elite",
        category: "Dispensadores"
    },

    'elite-Dispensadores Toalla Jumbo Autocorte Automatico': {
        title: "DISPENSADOR TOALLA JUMBO AUTOCORTE AUTOMATICO",
        image: "img/Toalla Jumbo Autocorte Automatico.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Elite",
        category: "Dispensadores"
    },

    'elite-Dispensadores Toalla Jumbo Palanca': {
        title: "DISPENSADOR TOALLA JUMBO PALANCA",
        image: "img/Toalla Jumbo Palanca.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Elite",
        category: "Dispensadores"
    },

    // WASSINGTON CUIDADOS DE PISO

    'wassington-Cera Autobrillo Uniwax': {
        title: "CERA AUTOBRILLO UNIWAX",
        image: "img2/Cera Autobrillo Uniwax.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Wassington",
        category: "Cuidado De Pisos"
    },

    'wassington-Cera Autobrillo Superwax': {
        title: "CERA AUTOBRILLO SUPERWAX",
        image: "img2/Cera Autobrillo Superwax.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Wassington",
        category: "Cuidado De Pisos"
    },

    'wassington-Cera Autobrillo Rex': {
        title: "CERA AUTOBRILLO REX",
        image: "img2/Cera Autobrillo Rex.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Wassington",
        category: "Cuidado De Pisos"
    },

    'wassington-Cera Acrilica Acrilwax': {
        title: "CERA ACRILICA ACRILWAX",
        image: "img2/Cera Acrilica Acrilwax.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Wassington",
        category: "Cuidado De Pisos"
    },

    'wassington-Sellador Acrilico Acrilwax': {
        title: "SELLADOR ACRILICO ACRILWAX",
        image: "img2/Sellador Acrilico acrilwax.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Wassington",
        category: "Cuidado De Pisos"
    },

    'wassington-Cera Madera Waxin': {
        title: "CERA MADERA WAXIN",
        image: "img2/Cera Madera Waxin.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Wassington",
        category: "Cuidado De Pisos"
    },

    'wassington-Acondicionador Kwik': {
        title: "ACONDICIONADOR KWIK",
        image: "img2/Acondicionador Kwik.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Wassington",
        category: "Cuidado De Pisos"
    },

    'wassington-Limpiador Pisos Flotantes Waxin': {
        title: "LIMPIADOR PISOS FLOTANTES WAXIN",
        image: "img2/Limpiador Pisos Flotantes Waxin.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Wassington",
        category: "Cuidado De Pisos"
    },

    'wassington-Limpia Alfombra Klin': {
        title: "LIMPIA ALFOMBRA KLIN",
        image: "img2/Limpia Alfombra Klin.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Wassington",
        category: "Cuidado De Pisos"
    },

    'wassington-Removedor Cera Acrilica Kito': {
        title: "REMOVEDOR CERA ACRILICA KITO",
        image: "img2/Removedor Cera Acrilica Kito.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Wassington",
        category: "Cuidado De Pisos"
    },

    'wassington-Removedor Cera Madera Kito': {
        title: "REMOVEDOR CERA MADERA KITO",
        image: "img2/Removedor Cera Madera Kito.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Wassington",
        category: "Cuidado De Pisos"
    },

    'wassington-Removedor Autobrillo Kito': {
        title: "REMOVEDOR AUTOBRILLO KITO",
        image: "img2/Removedor Autobrillo Kito.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Wassington",
        category: "Cuidado De Pisos"
    },

    // WASSINGTON CUIDADOS DE BAÑOS

    'wassington-Quita Sarro': {
        title: "QUITA SARRO",
        image: "img2/Quita Sarro.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Wassington",
        category: "Cuidado De Baños"
    },

    'wassington-Desodorante Para Mingitorio Power WC': {
        title: "DESODORANTE PARA MINGITORIO POWER WC",
        image: "img2/Desodorante Para Minguitorio Power WC.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Wassington",
        category: "Cuidado De Baños"
    },

    // WASSINGTON CUIDADOS DE COCINAS

    'wassington-Limpiador Multiuso Tiger': {
        title: "LIMPIADOR MULTIUSO TIGER",
        image: "img2/Limpiador Multiuso Tiger.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Wassington",
        category: "Cuidado De Cocinas"
    },

    'wassington-Desengrasante Panter I': {
        title: "DESENGRASANTE PANTER I",
        image: "img2/Desengrasante Panter I.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Wassington",
        category: "Cuidado De Cocinas"
    },

    'wassington-Desengrasante Panter H': {
        title: "DESENGRASANTE PANTER H",
        image: "img2/Desodorante Panter H.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Wassington",
        category: "Cuidado De Cocinas"
    },

    'wassington-Detergente 15 Back': {
        title: "DETERGENTE 15 BACK",
        image: "img2/Detergente 15 Back.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Wassington",
        category: "Cuidado De Cocinas"
    },

    'wassington-Lavavajilla Tiger Para Maquina Automatica': {
        title: "LAVAVAJILLA TIGER PARA MAQUINA AUTOMATICA",
        image: "img2/Lavavajilla Tiger Para Maquina Automatica.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Wassington",
        category: "Cuidado De Cocinas"
    },

    'wassington-Abrillantador Tiger Para Maquina Automatica': {
        title: "ABRILLANTADOR TIGER PARA MAQUINA AUTOMATICA",
        image: "img2/Abrillantador Tiger Para Maquina Automatica.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Wassington",
        category: "Cuidado De Cocinas"
    },
    
    // WASSINGTON CUIDADO PERSONAL

    'wassington-Limpiador De Manos Desengrasante Klin-up': {
        title: "LIMPIADOR DE MANOS DESENGRASANTE KLIN-UP",
        image: "img2/Limpiador De Manos Desengrasante Klin-up.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Wassington",
        category: "Cuidado Personal"
    },

    'wassington-Jabon Para Manos Klin-up': {
        title: "JABON PARA MANOS KLIN-UP",
        image: "img2/Jabon para Manos Klin-up .png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Wassington",
        category: "Cuidado Personal"
    },

    'wassington-Jabon Para Manos Bactericida Perfumado Klin-up': {
        title: "JABON PARA MANOS BACTERICIDA PERFUMADO KLIN-UP",
        image: "img2/Jabon Para Manos Bactericida Perfumado Klin-up.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Wassington",
        category: "Cuidado Personal"
    },

    'wassington-Alcohol En Gel': {
        title: "ALCOHOL EN GEL",
        image: "img2/Alcohol En Gel.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Wassington",
        category: "Cuidado Personal"
    },

    'wassington-Shampoo Perfumado Para Manos Rex': {
        title: "SHAMPOO PERFUMADO PARA MANOS REX",
        image: "img2/Shampoo Para Manos Perfumado Rex.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Wassington",
        category: "Cuidado Personal"
    },

    // WASSINGTON LIMPIADORES Y DESINFECTANTES

    'wassington-Limpiador Lysto Bactericida Cherry': {
        title: "LIMPIADOR LYSTO BACTERICIDA CHERRY",
        image: "img2/Limpiador Lysto Bactericida cherry.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Wassington",
        category: "Limpiadores Y Desinfectantes"
    },

    'wassington-Limpiador Desinfectante Sanitol Incoloro': {
        title: "LIMPIADOR DESINFECTANTE SANITOL INCOLORO",
        image: "img2/Limpiador Desinf Sanitol Incoloro.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Wassington",
        category: "Limpiadores Y Desinfectantes"
    },

    'wassington-Limpiador Desinfectante Sanitol Azul': {
        title: "LIMPIADOR DESINFECTANTE SANITOL AZUL",
        image: "img2/Limpiador Desinf Sanitol Azul.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Wassington",
        category: "Limpiadores Y Desinfectantes"
    },

    'wassington-Limpiador Desinfectante Sanitol Peroxido': {
        title: "LIMPIADOR DESINFECTANTE SANITOL PEROXIDO",
        image: "img2/Limpiador Desinf Sanitol Peroxido.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Wassington",
        category: "Limpiadores Y Desinfectantes"
    },

    'wassington-Limpiador Desodorante Concentrado Lysto': {
        title: "LIMPIADOR DESODORANTE CONCENTRADO LYSTO",
        image: "img2/Limpiador Deso Concentrado Lysto.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Wassington",
        category: "Limpiadores Y Desinfectantes"
    },

    'wassington-Limpiador Desodorante Rex': {
        title: "LIMPIADOR DESODORANTE REX",
        image: "img2/Limpiador Deso Rex.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Wassington",
        category: "Limpiadores Y Desinfectantes"
    },

    // WASSINGTON LIMPIAVIDRIOS Y MULTIUSOS
    
    'wassington-Limpiavidrios Spray': {
        title: "LIMPIAVIDRIOS SPRAY",
        image: "img2/Limpiavidrios Spray.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Wassington",
        category: "Limpiadores Y Desinfectantes"
    },

    'wassington-Limpiavidrios Y Superficies Rex': {
        title: "LIMPIAVIDRIOS Y SUPERFICIES REX",
        image: "img2/Limpiavidrios y superficies Rex.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Wassington",
        category: "Limpiadores Y Desinfectantes"
    },

    'wassington-Limpia Acero inoxidable Rex': {
        title: "LIMPIA ACERO INOXIDABLE REX",
        image: "img2/Limpia Acero Inox Rex.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Wassington",
        category: "Limpiadores Y Desinfectantes"
    },

    'wassington-Espuma Limpiadora Multiuso Rex': {
        title: "ESPUMA LIMPIADORA MULTIUSO REX",
        image: "img2/Espuma Limpiadora Multiuso Aerosol.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Wassington",
        category: "Limpiadores Y Desinfectantes"
    },

    'wassington-Limpiametales Rex': {
        title: "LIMPIAMETALES REX",
        image: "img2/Limpiametales Rex.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Wassington",
        category: "Limpiadores Y Desinfectantes"
    },

    'wassington-Limpiador Desodorante Extra Concentrado Lysto': {
        title: "LIMPIADOR DESODORANTE EXTRA CONCENTRADO LYSTO",
        image: "img2/Limpiador Deso Extra Concentrado Lysto.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Wassington",
        category: "Limpiadores Y Desinfectantes"
    },

    // ROYCO CARROS CESTOS Y CONTENEDORES

    'royco-Carro Mini Con Prensamopas Horizontal': {
        title: "CARRO MINI CON PRENSAMOPAS HORIZONTAL",
        image: "img3/Carro Mini Con Prensamopas Horizontal.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Royco",
        category: "Carros, Cestos Y Contenedores"
    },

    'royco-Carro Hotelero': {
        title: "CARRO HOTELERO",
        image: "img3/Carro Hotelero.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Royco",
        category: "Carros, Cestos Y Contenedores"
    },

    'royco-Carro Multiservicios Top': {
        title: "CARRO MULTISERVICIOS TOP",
        image: "img3/Carro Multiservicios Top.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Royco",
        category: "Carros, Cestos Y Contenedores"
    },

    'royco-Carro Double-Bucket': {
        title: "CARRO DOUBLE-BUCKET",
        image: "img3/Carro Double-Bucket.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Royco",
        category: "Carros, Cestos Y Contenedores"
    },

    'royco-Carro Auxiliar Top': {
        title: "CARRO AUXILIAR TOP",
        image: "img3/Carro Auxiliar Top.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Royco",
        category: "Carros, Cestos Y Contenedores"
    },

    'royco-Cesto a Pedal 15/30/60/100 Lts': {
        title: "CESTO A PEDAL 15/30/60/100 LTS",
        image: "img3/Cesto a Pedal.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Royco",
        category: "Carros, Cestos Y Contenedores"
    },
    
    'royco-Cesto Push 60/100 Lts': {
        title: "CESTO PUSH 60/100 LTS",
        image: "img3/Cesto Push.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Royco",
        category: "Carros, Cestos Y Contenedores"
    },

    'royco-Cesto Buzon 50 Lts': {
        title: "CESTO BUZON 50 LTS",
        image: "img3/Cesto Buzon.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Royco",
        category: "Carros, Cestos Y Contenedores"
    },

    'royco-Cesto Redondo 14/23 Lts': {
        title: "CESTO REDONDO 14/23 LTS",
        image: "img3/Cesto Redondo.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Royco",
        category: "Carros, Cestos Y Contenedores"
    },

    'royco-Contenedores 240 Lts': {
        title: "CONTENEDORES 240 LTS",
        image: "img3/Contenedores.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Royco",
        category: "Carros, Cestos Y Contenedores"
    },

    // ROYCO EQUIPAMIENTO DE LIMPIEZA

    'royco-Kit Wet Mop': {
        title: "KIT WET MOP",
        image: "img3/Kit Wet Mop.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Royco",
        category: "Equipamiento De Limpieza"
    },

    'royco-Balde 12 Lts Con Escurridor': {
        title: "BALDE 12 LTS CON ESCURRIDOR",
        image: "img3/Balde 12lt Con Escurridor.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Royco",
        category: "Equipamiento De Limpieza"
    },

    'royco-Balde Plastico 4 Lts': {
        title: "BALDE PLASTICO 4 LTS",
        image: "img3/Balde Plastico 4 lt.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Royco",
        category: "Equipamiento De Limpieza"
    },

    'royco-Bandeja Portaobjetos': {
        title: "BANDEJA PORTAOBJETOS",
        image: "img3/Bandeja Portaobjetos.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Royco",
        category: "Equipamiento De Limpieza"
    },

    'royco-Pala Aeropuerto': {
        title: "PALA AEROPUERTO",
        image: "img3/Pala Aeropuerto.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Royco",
        category: "Equipamiento De Limpieza"
    },

    'royco-Fibras Abrasivas y Zocaleros': {
        title: "FIBRAS ABRASICAS Y ZOCALEROS",
        image: "img3/Fibras Abrasivas y Zocalos.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Royco",
        category: "Equipamiento De Limpieza"
    },

    'royco-Discos Abrasivos 13/16/17/20 Pulgadas': {
        title: "DISCOS ABRASIVOS 13/16/17/20 PULGADAS",
        image: "img3/Discos Abrasivos.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Royco",
        category: "Equipamiento De Limpieza"
    },

    'royco-Extensores Telescopicos': {
        title: "EXTENSORES TELESCOPICOS",
        image: "img3/Extensores Telescopicos.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Royco",
        category: "Equipamiento De Limpieza"
    },

    'royco-Cambiador De Bebé': {
        title: "CAMBIADOR DE BEBE",
        image: "img3/Cambiador De Bebe.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Royco",
        category: "Equipamiento De Limpieza"
    },

    'royco-Señal De Piso Mojado': {
        title: "SEÑAL DE PISO MOJADO",
        image: "img3/Señal De Piso Mojado.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Royco",
        category: "Equipamiento De Limpieza"
    },

    // ROYCO EQUIPOS DE VIDRIO

    'royco-Lava Secavidrios Ambo Plastico': {
        title: "LAVA SECAVIDRIOS AMBO PLASTICO",
        image: "img3/Lava Secavidrios Ambo Plastico.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Royco",
        category: "Equipos De Vidrio"
    },

    'royco-Secavidrios Profesional Acero Inoxidable': {
        title: "SECAVIDRIOS PROFESIONAL ACERO INOXIDABLE",
        image: "img3/Secavidrios Profesional Acero inoxidable.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Royco",
        category: "Equipos De Vidrio"
    },

    'royco-Lavavidrios Vellon y Soporte': {
        title: "LAVAVIDRIOS VELLON Y SOPORTE",
        image: "img3/Lavavidrios Vellon y Soporte.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Royco",
        category: "Equipos De Vidrio"
    },

    'royco-Secavidrios King Plastico': {
        title: "SECAVIDRIOS KING PLASTICO",
        image: "img3/Secavidrios King Plastico.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Royco",
        category: "Equipos De Vidrio"
    },

    'royco-Soportes Lavavidrios': {
        title: "SOPORTES LAVAVIDRIOS",
        image: "img3/Soportes Lavavidrios.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Royco",
        category: "Equipos De Vidrio"
    },

    // ROYCO CABOS

    'royco-Cabo Acero Reforzado': {
        title: "CABO ACERO REFORZADO",
        image: "img3/Cabo Acero Reforzado.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Royco",
        category: "Cabos"
    },

    'royco-Cabo Aluminio Liso': {
        title: "CABO ALUMINIO LISO",
        image: "img3/Cabo De Aluminio Liso.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Royco",
        category: "Cabos"
    },


    'royco-Cabo Acero Inoxidable': {
        title: "CABO ACERO INOXIDABLE",
        image: "img3/Cabo Acero inoxidable.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Royco",
        category: "Cabos"
    },

    // ROYCO ESCOBAS BARREDORES Y ESCOBILLONES

    'royco-Escoba Plastica Italia': {
        title: "ESCOBA PLASTICA ITALIA",
        image: "img3/Escoba Plastica Italia.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Royco",
        category: "Escobas, Barredores y Escobillones"
    },

    'royco-Escobillon Plastico 40 Cm': {
        title: "ESCOBILLON PLASTICO 40 CM",
        image: "img3/Escobillon Plastico 40cm.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Royco",
        category: "Escobas, Barredores y Escobillones"
    },

    'royco-Escobillon Cordero 30 Cm': {
        title: "ESCOBILLON CORDERO 30 CM",
        image: "img3/Escobillon Cordero 30cm.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Royco",
        category: "Escobas, Barredores y Escobillones"
    },

    'royco-Barrendero Base Plastica 60 Cm': {
        title: "BARRENDERO BASE PLASTICA 60 CM",
        image: "img3/Barrendero Base Plastica 60cm.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Royco",
        category: "Escobas, Barredores y Escobillones"
    },

    'royco-Barrendero Base Madera 80 Cm': {
        title: "BARRENDERO BASE MADERA 80 CM",
        image: "img3/Barrendero Base Madera 80cm.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Royco",
        category: "Escobas, Barredores y Escobillones"
    },

    'royco-Barredor Profesional Domestico Completo': {
        title: "BARREDOR PROFESIONAL DOMESTICO COMPLETO",
        image: "img3/Barredor Profesional Domestico Completo.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Royco",
        category: "Escobas, Barredores y Escobillones"
    },

    'royco-Barredor Profesional Acrilico Completo': {
        title: "BARREDOR PROFESIONAL ACRILICO COMPLETO",
        image: "img3/Barredor Profesional Acrilico Completo.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Royco",
        category: "Escobas, Barredores y Escobillones"
    },

    'royco-Barredor Profesional Algodon Completo': {
        title: "BARREDOR PROFESIONAL ALGODON COMPLETO",
        image: "img3/Barredor Profesional Algodon Completo.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Royco",
        category: "Escobas, Barredores y Escobillones"
    },

    'royco-Armazon Profesional 45/60/80/100/120 Cm': {
        title: "ARMAZON PROFESIONAL 45/60/80/100/120 Cm",
        image: "img3/Armazon Profesional.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Royco",
        category: "Escobas, Barredores y Escobillones"
    },

    // ROYCO SECADORES DE PISO

    'royco-Musto': {
        title: "SECADOR DE PISO MUSTO",
        image: "img3/Secadores De Piso Musto.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Royco",
        category: "Secadores De Piso"
    },

    'royco-Aluminio Blanco': {
        title: "SECADOR DE PISO ALUMINIO BLANCO",
        image: "img3/Secadores De Piso De Aluminio Blanco.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Royco",
        category: "Secadores De Piso"
    },

    'royco-Twister': {
        title: "SECADOR DE PISO Twister",
        image: "img3/Secador De Piso Twister.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Royco",
        category: "Secadores De Piso"
    },

    // PRODUCTOS VARIOS TRAPOS Y PAÑOS

    'productos varios-Paños Multiuso De Cocina': {
        title: "PAÑOS MULTIUSO DE COCINA",
        image: "Img4/paños multiuso de cocina.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Produtos Varios",
        category: "Trapos Y Paños"
    },

    'productos varios-Paños Microfibra': {
        title: "PAÑOS MICROFIBRA",
        image: "img4/Paños Microfibra.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Produtos Varios",
        category: "Trapos Y Paños"
    },

    'productos varios-Rejilla Doble s/coche': {
        title: "REJILLA DOBLE S/DOBLE",
        image: "img4/Rejilla doble.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Produtos Varios",
        category: "Trapos Y Paños"
    },

    'productos varios-Rejilla Simple De Algodon': {
        title: "REJILLA SIMPLE DE ALGODON",
        image: "img4/Rejilla Simple Algodon.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Produtos Varios",
        category: "Trapos Y Paños"
    },

    'productos varios-Rejilla Para Coche Grande': {
        title: "REJILLA PARA COCHE Grande",
        image: "img4/Rejilla Para Coche Grande.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Produtos Varios",
        category: "Trapos Y Paños"
    },

    'productos varios-Repasador Nido De Abeja': {
        title: "REPASADOR NIDO DE ABEJA",
        image: "img4/Repasador Nido De Abeja.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Produtos Varios",
        category: "Trapos Y Paños"
    },

    'productos varios-Rejilla Americana': {
        title: "REJILLA AMERICANA",
        image: "img4/Rejilla Americana.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Produtos Varios",
        category: "Trapos Y Paños"
    },

    'productos varios-Rejilla Pabilo': {
        title: "REJILLA PABILO",
        image: "img4/Rejilla Pabilo.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Produtos Varios",
        category: "Trapos Y Paños"
    },

    'productos varios-Trapo De Piso Star Costurado Blanco': {
        title: "TRAPO DE PISO STAR COSTURADO BLANCO",
        image: "img4/Trapo de Piso Star Blanco.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Produtos Varios",
        category: "Trapos Y Paños"
    },

    'productos varios-Trapo De Piso Star Costurado Gris': {
        title: "TRAPO DE PISO STAR COSTURADO GRIS",
        image: "img4/Trapo de Piso Star Gris.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Produtos Varios",
        category: "Trapos Y Paños"
    },

    'productos varios-Trapo De Piso Blanco Reforzado': {
        title: "TRAPO DE PISO BLANCO REFORZADO",
        image: "img4/Trapo de Piso Blanco Reforzado.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Produtos Varios",
        category: "Trapos Y Paños"
    },

    'productos varios-Trapo De Piso Gris Reforzado': {
        title: "TRAPO DE PISO GRIS REFORZADO",
        image: "img4/Trapo de Piso Reforzado Gris.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Produtos Varios",
        category: "Trapos Y Paños"
    },

    'productos varios-Franela Naranja': {
        title: "FRANELA NARANJA",
        image: "img4/Franela Naranja.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Produtos Varios",
        category: "Trapos Y Paños"
    },

    // PRODUCTOS VARIOS varios

    'productos varios-Blem Lustramuebles En Aerosol': {
        title: "BLEM LUSTRAMUEBLES EN AEROSOL",
        image: "img4/Blen Lustramuebles.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Produtos Varios",
        category: "Varios"
    },

    'productos varios-Lustramuebles Ceramicol En Aerosol': {
        title: "LUSTRAMUEBLES CERAMICOL EN AEROSOL",
        image: "img4/ceramicol Lustramuebles.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Produtos Varios",
        category: "Varios"
    },

    'productos varios-Desinfectante Lysoform En Aerosol': {
        title: "DESINFECTANTE LYSOFORM EN AEROSOL",
        image: "img4/Lysoform desinfectante.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Produtos Varios",
        category: "Varios"
    },

    'productos varios-Fuyi Mata Moscas Y Mosquitos': {
        title: "FUYI MATA MOSCAS Y MOSQUITOS",
        image: "img4/fuyi mata moscas y mosquitos.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Produtos Varios",
        category: "Varios"
    },

    'productos varios-Desodorante De Ambiente Glade': {
        title: "DESODORANTE DE AMBIENTE GLADE",
        image: "img4/glade desodorante de ambiente.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Produtos Varios",
        category: "Varios"
    },

    'productos varios-Raid Mata Moscas Y Mosquitos': {
        title: "RAID MATA MOSCAS Y MOSQUITOS",
        image: "img4/raid mata moscas y mosquitos .png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Produtos Varios",
        category: "Varios"
    },

    'productos varios-Pato Gel': {
        title: "PATO GEL",
        image: "img4/Pato Gel.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Produtos Varios",
        category: "Varios"
    },

    'productos varios-Esencia De Ambiente Feel Y Smell': {
        title: "ESENCIA DE AMBIENTE FEEL Y SMELL",
        image: "img4/esencia de ambiente feel y smell.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Produtos Varios",
        category: "Varios"
    },

    'productos varios-Limpiador Cremoso Cif': {
        title: "LIMPIADOR CREMOSO CIF",
        image: "img4/Cif limpiador.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Produtos Varios",
        category: "Varios"
    },


    'productos varios-Off En Aerosol': {
        title: "OFF EN AEROSOL",
        image: "img4/Off Aerosol.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Produtos Varios",
        category: "Varios"
    },


    'productos varios-Detergente Ala Lavavajillas': {
        title: "DETERGENTE ALA LAVAVAJILLAS",
        image: "img4/Ala lavavajillas Detergente.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Produtos Varios",
        category: "Varios"
    },


    'productos varios-Limpiavidrios Cif': {
        title: "LIMPIAVIDRIOS CIF",
        image: "img4/Cif limpia vidrios.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Produtos Varios",
        category: "Varios"
    },


    'productos varios-Echo Listo': {
        title: "ECHO LISTO",
        image: "img4/echo liso.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Produtos Varios",
        category: "Varios"
    },


    'productos varios-Ceramicol Autobrillo': {
        title: "CERAMICOL AUTOBRILLO",
        image: "img4/Ceramicol autobrillo.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Produtos Varios",
        category: "Varios"
    },


    'productos varios-Ceramicol Lampazos': {
        title: "CERAMICOL LAMPAZOS",
        image: "img4/Ceramicol lampazos.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Produtos Varios",
        category: "Varios"
    },


    'productos varios-Alcohol Frau 500ml': {
        title: "ALCOHOL FRAU 500ML",
        image: "img4/Alcohol frau.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Produtos Varios",
        category: "Varios"
    },

    'productos varios-Cif Gel Lavandina 2l': {
        title: "CIF GEL LAVANDINA 2L",
        image: "img4/Cif gel con lavandina.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Produtos Varios",
        category: "Varios"
    },

    'productos varios-Pato Pastillas Autoadhesivas': {
        title: "PATO PASTILLAS AUTOADHESIVAS",
        image: "img4/Pato pastillas autoadhesivas.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Produtos Varios",
        category: "Varios"
    },


    'productos varios-Glade Pastillas': {
        title: "GLADE PASTILLAS",
        image: "img4/Glade pastillas.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Produtos Varios",
        category: "Varios"
    },


    'productos varios-Pulverizadores 500/1000 ml': {
        title: "PULVERIZADORES 500/1000 ML",
        image: "img4/Pulverizadores.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Produtos Varios",
        category: "Varios"
    },


    'productos varios-Fibra Esponja Lisa': {
        title: "FIBRA ESPONJA LISA",
        image: "img4/Fibra esponja lisa.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Produtos Varios",
        category: "Varios"
    },


    'productos varios-Fibra Verde Multiuso': {
        title: "FIBRA VERDE MULTIUSO",
        image: "img4/Fibra verde multiuso.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Produtos Varios",
        category: "Varios"
    },

    'productos varios-Esponja De Acero Inoxidable': {
        title: "ESPONJA DE ACERO INOXIDABLE",
        image: "img4/Esponja de acero inoxidable.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Produtos Varios",
        category: "Varios"
    },

    'productos varios-Lana De Acero Batuque': {
        title: "LANA DE ACERO BATUQUE",
        image: "img4/Lana de acero batuque.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Produtos Varios",
        category: "Varios"
    },

    'productos varios-Pala Con Cabo': {
        title: "PALA CON CABO",
        image: "img4/Pala con Cabo.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Produtos Varios",
        category: "Varios"
    },

    'productos varios-Balde 13 lt Con Mango Metalico': {
        title: "BALDE 13 LT CON MANGO METALICO",
        image: "img4/Balde 13 lt con mango metalico.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Produtos Varios",
        category: "Varios"
    },

    'productos varios-Balde Plastico 10 lt': {
        title: "BALDE PLASTICO 10 LT",
        image: "img4/Balde plastico 10 lt.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Produtos Varios",
        category: "Varios"
    },

    'productos varios-Escobilla De Baño': {
        title: "ESCOBILLA DE BAÑO",
        image: "img4/Escoba de baño.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Produtos Varios",
        category: "Varios"
    },

    'productos varios-Plumero De Techo': {
        title: "PLUMERO DE TECHO",
        image: "img4/Plumero De Techo.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Produtos Varios",
        category: "Varios"
    },

    'productos varios-Plumero De Lana': {
        title: "PLUMERO DE LANA",
        image: "img4/Plumero de Lana.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Produtos Varios",
        category: "Varios"
    },

    'productos varios-Bolsas De Residuos': {
        title: "BOLSAS DE RESIDUOS",
        image: "img4/Bolsas de RESIDUOS.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Produtos Varios",
        category: "Varios"
    },


    'productos varios-Guantes Moteados': {
        title: "GUANTES MOTEADOS",
        image: "img4/Guantes Moteados.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Produtos Varios",
        category: "Varios"
    },

    'productos varios-Guantes De Latex S/M/L': {
        title: "GUANTES DE LATEX S/M/L",
        image: "img4/Guantes de latex.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Produtos Varios",
        category: "Varios"
    },

    'productos varios-Guantes De Nitrilo S/M/L': {
        title: "GUANTES DE NITRILO S/M/L",
        image: "img4/Guantes de nitrilo.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Produtos Varios",
        category: "Varios"
    },

    'productos varios-Mopa Microfibra Blanca': {
        title: "MOPA MICROFIBRA BLANCA",
        image: "img4/Mopa Microfibra Blanca.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Produtos Varios",
        category: "Varios"
    },

    'productos varios-Mopin Algodon Blanco': {
        title: "MOPIN ALGODON BLANCO",
        image: "img4/Mopin Algodon Blanco.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Produtos Varios",
        category: "Varios"
    },

    'productos varios-Plumero Nacional': {
        title: "PLUMERO NACIONAL",
        image: "img4/Plumero nacional.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Produtos Varios",
        category: "Varios"
    },

    'productos varios-Pasacera': {
        title: "PASACERA",
        image: "img4/Pasacera.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Produtos Varios",
        category: "Varios"
    },

    'productos varios-Sopapa': {
        title: "SOPAPA",
        image: "img4/Sopapa.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Produtos Varios",
        category: "Varios"
    },

    'productos varios-Secadores De Pisos 40/50 cm': {
        title: "SECADORES DE PISOS 40/50 CM",
        image: "img4/Secadores de piso.png",
        description: "breve Descripción?",
        features: [
            "COLOR: Blanco",
            "MEDIDAS DE BULTO/CAJA: 224mm x 205mm x 237mm",
            "PAQUETES POR BULTO/CAJA: 6",
            "DOSIFICACIÓN: 2000",
        ],
        brand: "Produtos Varios",
        category: "Varios"
    },

};

// Variables para el slider de testimonios
let currentTestimonial = 1;
const totalTestimonials = 3;

// Variables globales
let currentFilter = { brand: 'all', category: 'all' };
let allProducts = [];

// Función para alternar categorías
function toggleCategory(categoryId) {
    const content = document.getElementById(`${categoryId}-content`);
    const arrow = document.getElementById(`${categoryId}-arrow`);
    
    // Cerrar todas las otras categorías
    const allContents = document.querySelectorAll('.category-content');
    const allArrows = document.querySelectorAll('.category-arrow');
    
    allContents.forEach((item, index) => {
        if (item.id !== `${categoryId}-content`) {
            item.classList.remove('active');
            allArrows[index].classList.remove('fa-chevron-up');
            allArrows[index].classList.add('fa-chevron-down');
        }
    });

    // Alternar la categoría seleccionada
    content.classList.toggle('active');
    
    if (content.classList.contains('active')) {
        arrow.classList.remove('fa-chevron-down');
        arrow.classList.add('fa-chevron-up');
    } else {
        arrow.classList.remove('fa-chevron-up');
        arrow.classList.add('fa-chevron-down');
    }
}

    // Toggle sub-subcategorías
function toggleSubSubcategory(event, id) {
    event.preventDefault(); // Evita scroll al top
    const el = document.getElementById(id);
    el.classList.toggle('active'); // Alterna clase 'active' que muestra la sub-subcategoría
}

// Función para filtrar productos
function filterProducts(brand, category) {
    currentFilter = { brand, category };
    
    const products = document.querySelectorAll('.product-card');
    
    products.forEach(product => {
        const productBrand = product.getAttribute('data-brand');
        const productCategory = product.getAttribute('data-category');
        
        if  (
            productBrand === brand && (
                productCategory === category || 
                productCategory.startsWith(category) // Coincide con Alto/Bajo metraje, etc.
            )
        ) {
            product.classList.remove('hidden');
            product.classList.add('filtered');
        } else {
            product.classList.add('hidden');
            product.classList.remove('filtered');
        }
    });
    
    // Actualizar título de la sección
    updateSectionTitle(brand, category);
}

// Función para actualizar el título de la sección
function updateSectionTitle(brand, category) {
    const pageTitle = document.querySelector('.page-title h1');
    const brandNames = {
        'elite': 'ELITE',
        'wassington': 'WASSINGTON',
        'royco': 'ROYCO',
        'productos varios': 'PRODUCTOS VARIOS'
    };

    pageTitle.innerText = category.toUpperCase();
     
    const categoryNames = {
        'Papel Higiénico': 'PAPEL HIGIÉNICO',
        'Papel Higiénico Alto Metraje': 'PAPEL HIGIÉNICO ALTO METRAJE',
        'Papel Higiénico Bajo Metraje': 'PAPEL HIGIÉNICO BAJO METRAJE',
        'Toallas De Papel': 'TOALLAS DE PAPEL',
        'Toallas De Papel En Rollo': 'TOALLAS DE PAPEL EN ROLLO',
        'Toallas De Papel Intercaladas': 'TOALLAS DE PAPEL INTERCALADAS',
        'Rollos Y Bobinas': 'ROLLOS Y BOBINAS',
        'Servilletas': 'SERVILLETAS',
        'Paños De Limpieza': 'PAÑOS DE LIMPIEZA',
        'Jabones Y Alcoholes': 'JABONES Y ALCOHOLES',
        'Dispensadores': 'DISPENSADORES',
        'Cuidado De Pisos': 'CUIDADO DE PISOS',
        'Cuidado De Baños': 'CUIDADO DE BAÑOS',
        'Cuidado De Cocinas': 'CUIDADO DE COCINAS',
        'Cuidado Personal': 'CUIDADO PERSONAL',
        'Limpiadores Y Desinfectantes': 'LIMPIADORES Y DESINFECTANTES',
        'Limpiavidrios Y Multiusos': 'LIMPIAVIDRIOS Y MULTIUSOS',
        'Carros, Cestos Y Contenedores': 'CARROS, CESTOS Y CONTENEDORES',
        'Equipamiento De Limpieza': 'EQUIPAMIENTO DE LIMPIEZA',
        'Equipos De Vidrio': 'EQUIPOS DE VIDRIO',
        'Cabos': 'CABOS',
        'Escobas, Barredores Y Escobillones': 'ESCOBAS, BARREDORES Y ESCOBILLONES',
        'Secadores De Piso': 'SECADORES DE PISO',
        'Trapos Y Paños': 'TRAPOS Y PAÑOS',
        'Varios': 'VARIOS',
    };
    
    pageTitle.textContent = `${brandNames[brand]} - ${categoryNames[category]}`;
}

// Función para mostrar todos los productos
function showAllProducts() {
    const products = document.querySelectorAll('.product-card');
    products.forEach(product => {
        product.classList.remove('hidden');
        product.classList.add('filtered');
    });
    
    document.querySelector('.page-title h1').textContent = 'PRODUCTOS';
}

// Función para buscar productos
function searchProducts(searchTerm) {
    const products = document.querySelectorAll('.product-card');
    const term = searchTerm.toLowerCase();
    
    if (term === '') {
        showAllProducts();
        return;
    }
    
    products.forEach(product => {
        const title = product.querySelector('h3').textContent.toLowerCase();
        const brand = product.getAttribute('data-brand').toLowerCase();
        const category = product.getAttribute('data-category').toLowerCase();
        
        if (title.includes(term) || brand.includes(term) || category.includes(term)) {
            product.classList.remove('hidden');
            product.classList.add('filtered');
        } else {
            product.classList.add('hidden');
            product.classList.remove('filtered');
        }
    });
    
    document.querySelector('.page-title h1').textContent = `RESULTADOS: "${searchTerm}"`;
}

// Función para mostrar información del producto
function showProductInfo(productId) {
    const product = productData[productId];
    if (!product) return;
    
    const modal = document.getElementById('productModal');
    const modalBody = document.getElementById('modalBody');
    
    modalBody.innerHTML = `
        <img src="${product.image}" alt="${product.title}" style="width: 100%; height: 300px; object-fit: cover; border-radius: 15px; margin-bottom: 1rem;">
        <h2 style="color: #0064a2; font-size: 1.8rem; margin-bottom: 0.5rem;">${product.title}</h2>
        <p style="color: #255668; font-size: 1.1rem; line-height: 1.8; margin-bottom: 1.5rem;">${product.description}</p>
        
        <div style="margin-bottom: 1rem;">
            <h3 style="color: #0064a2; font-size: 1.3rem; margin-bottom: 0.5rem;">CARACTERÍSTICAS:</h3>
            <ul style="list-style: none; padding: 0;">
                ${product.features.map(feature => `
                    <li style="padding: 0.3rem 0; color: #255668; position: relative; padding-left: 1.2rem;">
                        <span style="position: absolute; left: 0; color: #3da4d8; font-weight: bold;">✓</span>
                        ${feature}
                    </li>
                `).join('')}
            </ul>
        </div>
        
        <div style="text-align: center; margin-top: 1.5rem;">
            <button onclick="closeModal()" style="background: #0064a2; color: white; border: none; padding: 15px 25px; border-radius: 25px; font-weight: 800; cursor: pointer; margin-right: 1rem;">COTIZACIÓN</button>
            <button onclick="closeModal()" style="background: #0064a2; color: white; border: none; padding: 15px 25px; border-radius: 25px; font-weight: 800; cursor: pointer;">FICHA TÉCNICA</button>
        </div>
    `;
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    modal.scrollTop = 0; 
}

// Función para cerrar modal
function closeModal() {
    const modal = document.getElementById('productModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Función para alternar chatbot
function toggleChat() {
    const popup = document.getElementById('chatPopup');
    if (popup.style.display === 'none' || popup.style.display === '') {
        popup.style.display = 'block';
    } else {
        popup.style.display = 'none';
    }
}

// Función para mostrar respuestas FAQ
function showAnswer(questionNumber) {
    const answer = document.getElementById('answer' + questionNumber);
    const allAnswers = document.querySelectorAll('.answer');
    
    allAnswers.forEach(ans => {
        if (ans !== answer) {
            ans.style.display = 'none';
        }
    });
    
    if (answer.style.display === 'none' || answer.style.display === '') {
        answer.style.display = 'block';
    } else {
        answer.style.display = 'none';
    }
}

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    // Configurar buscador
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.querySelector('.search-btn');
    
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.trim();
        searchProducts(searchTerm);
    });
    
    searchBtn.addEventListener('click', function() {
        const searchTerm = searchInput.value.trim();
        searchProducts(searchTerm);
    });
    
    // Búsqueda con Enter
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            const searchTerm = this.value.trim();
            searchProducts(searchTerm);
        }
    });
    
    // Cerrar modal al hacer clic fuera
    window.addEventListener('click', function(event) {
        const modal = document.getElementById('productModal');
        if (event.target === modal) {
            closeModal();
        }
    });
    
    // Cerrar modal con tecla Escape
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            closeModal();
        }
    });
    
    // Cerrar chatbot al hacer clic fuera
    document.addEventListener('click', (e) => {
        const chatbot = document.querySelector('.chatbot');
        const popup = document.getElementById('chatPopup');
        
        if (!chatbot.contains(e.target) && popup.style.display === 'block') {
            popup.style.display = 'none';
        }
    });
    
    // Animación inicial de productos
    const products = document.querySelectorAll('.product-card');
    products.forEach((product, index) => {
        setTimeout(() => {
            product.style.opacity = '1';
            product.style.transform = 'translateY(0)';
        }, index * 100);
    });
    
    // Inicializar productos
    allProducts = Array.from(products);
    
    // Smooth scrolling para enlaces internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// Función para limpiar búsqueda
function clearSearch() {
    document.getElementById('searchInput').value = '';
    showAllProducts();
}

// Función para destacar texto en búsqueda
function highlightSearchTerm(text, term) {
    if (!term) return text;
    
    const regex = new RegExp(`(${term})`, 'gi');
    return text.replace(regex, '<mark style="background: #fef3c7; padding: 2px 4px; border-radius: 3px;">$1</mark>');
}

// Animación de entrada para productos filtrados
function animateFilteredProducts() {
    const visibleProducts = document.querySelectorAll('.product-card:not(.hidden)');
    
    visibleProducts.forEach((product, index) => {
        product.style.opacity = '0';
        product.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            product.style.transition = 'all 0.5s ease';
            product.style.opacity = '1';
            product.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// Contador de productos visibles
function updateProductCount() {
    const visibleProducts = document.querySelectorAll('.product-card:not(.hidden)');
    const totalProducts = document.querySelectorAll('.product-card');
    
    console.log(`Mostrando ${visibleProducts.length} de ${totalProducts.length} productos`);
}
