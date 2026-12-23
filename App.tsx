import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';

const platforms = ['Pocket Option', 'Bullex', 'Exnova', 'Quotex', 'Binomo', 'Olymp Trade'];

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return <View style={styles.panel}><Text style={styles.panelTitle}>{title}</Text>{children}</View>;
}

export default function App() {
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.brand}>TRADE AI PRO</Text>
        <Text style={styles.subtitle}>MOBILE · MERCADO REAL</Text>
        <View style={styles.notice}><Text style={styles.noticeText}>BASE INICIAL · ANÁLISE MANUAL</Text></View>
        <Panel title="PLATAFORMAS">
          <View style={styles.chips}>{platforms.map(p => <View key={p} style={styles.chip}><Text style={styles.chipText}>{p}</Text></View>)}</View>
          <Text style={styles.muted}>Seleção visual inicial. Conectores e compatibilidade serão validados individualmente.</Text>
        </Panel>
        <Panel title="PERÍODO">
          <Text style={styles.value}>M1  ·  M5</Text>
        </Panel>
        <Panel title="CENTRAL DE INTELIGÊNCIA">
          <Text style={styles.value}>Módulos de análise ainda não conectados</Text>
          <Text style={styles.muted}>Nenhum sinal será inventado ou apresentado como dado real.</Text>
        </Panel>
        <Panel title="SINAL">
          <Text style={styles.wait}>AGUARDAR</Text>
          <Text style={styles.muted}>Aguardando fonte de dados validada e motor de análise testado.</Text>
        </Panel>
        <View style={styles.stop}><Text style={styles.stopText}>STOP ALL · interface inicial</Text></View>
        <Text style={styles.footer}>Sem gale · Sem martingale · Sem execução automática</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:{flex:1,backgroundColor:'#080E1B'},
  content:{padding:20,paddingBottom:36},
  brand:{fontSize:29,fontWeight:'800',color:'#FFFFFF',letterSpacing:1},
  subtitle:{color:'#36D6AE',fontSize:12,fontWeight:'700',letterSpacing:2,marginTop:4,marginBottom:22},
  notice:{backgroundColor:'#102B2A',borderColor:'#1E6558',borderWidth:1,borderRadius:10,padding:11,marginBottom:16},
  noticeText:{color:'#72E5C5',fontWeight:'700',fontSize:11},
  panel:{backgroundColor:'#151F32',borderRadius:15,padding:17,marginBottom:14,borderWidth:1,borderColor:'#26334A'},
  panelTitle:{color:'#B8C6DC',fontSize:12,fontWeight:'800',letterSpacing:1,marginBottom:13},
  chips:{flexDirection:'row',flexWrap:'wrap',gap:8},
  chip:{backgroundColor:'#24324A',borderRadius:9,paddingVertical:9,paddingHorizontal:11},
  chipText:{color:'#FFFFFF',fontSize:13,fontWeight:'600'},
  value:{color:'#FFFFFF',fontSize:18,fontWeight:'700'},
  muted:{color:'#93A2B9',fontSize:12,lineHeight:18,marginTop:9},
  wait:{color:'#F2C45C',fontSize:27,fontWeight:'900'},
  stop:{backgroundColor:'#8F252E',borderRadius:12,padding:16,alignItems:'center',marginTop:2},
  stopText:{color:'#FFFFFF',fontWeight:'900',letterSpacing:1},
  footer:{color:'#7F8DA3',fontSize:11,textAlign:'center',marginTop:18}
});
