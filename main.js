document.addEventListener('DOMContentLoaded', () => {
    // Selecciona los elementos del DOM
    const rojoRange = document.getElementById('rojo-range');
    const verdeRange = document.getElementById('verde-range');
    const azulRange = document.getElementById('azul-range');

    const rojoNumber = document.getElementById('rojo-number');
    const verdeNumber = document.getElementById('verde-number');
    const azulNumber = document.getElementById('azul-number');

    const colorPicker = document.getElementById('color-picker');
    const colorBox = document.getElementById('color-box');
    const hexCodeText = document.getElementById('hex-code');

    // Función para convertir un valor de 0-255 a hexadecimal (2 dígitos)
    const toHex = (c) => {
        const hex = parseInt(c).toString(16);
        return hex.length === 1 ? "0" + hex : hex;
    }

    // Función para convertir un código hexadecimal a un objeto RGB
    const hexToRgb = (hex) => {
        const r = parseInt(hex.substring(1, 3), 16);
        const g = parseInt(hex.substring(3, 5), 16);
        const b = parseInt(hex.substring(5, 7), 16);
        return { r, g, b };
    }

    // Función principal que actualiza el color y el código
    const updateColor = () => {
        const rojo = rojoNumber.value;
        const verde = verdeNumber.value;
        const azul = azulNumber.value;
        
        const rgbColor = `rgb(${rojo}, ${verde}, ${azul})`;
        
        colorBox.style.backgroundColor = rgbColor;
        
        const hexColor = `#${toHex(rojo)}${toHex(verde)}${toHex(azul)}`;
        
        hexCodeText.textContent = hexColor.toUpperCase();

        colorPicker.value = hexColor;
    }

    // Función para sincronizar los valores
    const syncInputs = (source, value) => {
        if (source === 'range') {
            rojoNumber.value = rojoRange.value;
            verdeNumber.value = verdeRange.value;
            azulNumber.value = azulRange.value;
        } else if (source === 'number') {
            rojoRange.value = rojoNumber.value;
            verdeRange.value = verdeNumber.value;
            azulRange.value = azulNumber.value;
        } else if (source === 'picker') {
            const rgb = hexToRgb(value);
            rojoRange.value = rgb.r;
            verdeRange.value = rgb.g;
            azulRange.value = rgb.b;
            rojoNumber.value = rgb.r;
            verdeNumber.value = rgb.g;
            azulNumber.value = rgb.b;
        }
        updateColor();
    };

    // Agrega "escuchadores de eventos" a todos los controles
    rojoRange.addEventListener('input', () => syncInputs('range'));
    verdeRange.addEventListener('input', () => syncInputs('range'));
    azulRange.addEventListener('input', () => syncInputs('range'));

    rojoNumber.addEventListener('input', () => syncInputs('number'));
    verdeNumber.addEventListener('input', () => syncInputs('number'));
    azulNumber.addEventListener('input', () => syncInputs('number'));

    colorPicker.addEventListener('input', (event) => syncInputs('picker', event.target.value));

    // Llama a la función al cargar la página para inicializar los valores
    updateColor();
});