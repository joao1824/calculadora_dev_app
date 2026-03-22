import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { useState, useEffect } from 'react';


export const Calculadora = () => {
    const [displayValue, setDisplayValue] = useState('0');

    const tecla = (label, imageSource) => {
      return (
        <TouchableOpacity 
          style={styles.botao} 
          onPress={() => handleTeclaPress(label)}
        >
          {imageSource ? (
            <Image 
              source={imageSource} 
              style={{ width: 30, height: 30 }} 
            />
          ) : (
            <Text style={styles.texto_botao}>{label}</Text>
          )}
        </TouchableOpacity>
      );
    };

    const handleTeclaPress = (label) => {

      if (!label) return;

      if (label === 'C') {
        setDisplayValue('0');
        return;
      }

      if (label === 'DEL') {
        setDisplayValue((prev) => prev.slice(0, -1) || '0');
        return;
      }

      if (label === '=') {
        let novo_valor = displayValue;

        if (['+', '-', '*', '/'].includes(displayValue.slice(-1))) {
          novo_valor = displayValue.slice(0, -1);
        }

        try {
          const result = eval(novo_valor);
          setDisplayValue(result.toString());
        } catch {
          setDisplayValue('Error');
        }

        return;
      }
      
      if (['+', '-', '*', '/'].includes(label)) {
        setDisplayValue((prev) => {
          const ultimo = prev.slice(-1);

          if (['+', '-', '*', '/'].includes(ultimo)) {
            return prev.slice(0, -1) + label;
          }

          return prev + label;
        });
        return;
      }

      setDisplayValue((prev) => (prev === '0' ? label : prev + label));
    };


    return (
        <View style={styles.main}>
            <View style={styles.display}>
                <Text style={styles.texto_display}>{displayValue}</Text>
            </View>
            <View style={styles.teclas}>
                <View style={styles.linha}>
                    {tecla('C')}
                    {tecla()}
                    {tecla()}
                    {tecla('DEL', require('../assets/excluir.png'))}

                </View>
                <View style={styles.linha}>
                    {tecla('7')}
                    {tecla('8')}
                    {tecla('9')}
                    {tecla('/')}
                </View>
                <View style={styles.linha}>
                    {tecla('4')}
                    {tecla('5')}
                    {tecla('6')}
                    {tecla('*')}
                </View>
                <View style={styles.linha}>
                    {tecla('1')}
                    {tecla('2')}
                    {tecla('3')}
                    {tecla('-')}
                </View>
                <View style={styles.linha}>
                    {tecla('0')}
                    {tecla('.')}
                    {tecla('=')}
                    {tecla('+')}
                </View>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: '#354f59',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: '100%'
  },
  display: {
    backgroundColor: '#eee',
    width: '100%',
    height: '30%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  texto_display: {
    fontSize: 40,
    fontWeight: 'bold',
    marginLeft: 'auto',
    marginRight: 20
  },
  teclas: {
    backgroundColor: '#ccc',
    width: '100%',
    height: '70%',
    alignItems: 'center',
    justifyContent: 'center',

  },
  botao: {
    backgroundColor: '#fff',
    width: 90,
    height: 100,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    margin: 5
  },
  texto_botao: {
    fontSize: 20,
    fontWeight: 'bold'
  },
  linha: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  }

});



export default Calculadora;