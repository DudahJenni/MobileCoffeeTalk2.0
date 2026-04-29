import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, ScrollView, Image, useEffect
} from 'react-native';

// ─── HEADER ───────────────────────────────────────────────
function Header({ screen, setScreen }) {
  return (
    <View style={h.wrapper}>
      <View style={h.top}>
        <View style={h.logoRow}>
          <View style={h.icon} />
          <Text style={h.logoPixel}>INDIGO</Text>
          <Text style={h.logoBrew}> brew</Text>
        </View>
        <View style={h.rightTop}>
          <Text style={h.bemVindo}>bem-vindo, usuário</Text>
          <TouchableOpacity onPress={() => setScreen('perfil')}>
            <View style={h.userIcon} />
          </TouchableOpacity>
        </View>
      </View>
      <View style={h.nav}>
        {['inicio','receitas','contato'].map((s) => (
          <TouchableOpacity key={s} onPress={() => setScreen(s)}>
            <Text style={[h.navItem, screen === s && h.navActive]}>
              {s.toUpperCase()}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const h = StyleSheet.create({
  wrapper: { backgroundColor: '#fff', paddingTop: 40, borderBottomWidth: 1, borderColor: '#ddd' },
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingBottom: 6 },
  logoRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  icon: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#7B5EA7' },
  logoPixel: { fontSize: 22, fontWeight: 'bold', letterSpacing: 4, color: '#000' },
  logoBrew: { fontSize: 18, fontStyle: 'italic', color: '#7B5EA7' },
  rightTop: { alignItems: 'flex-end', gap: 4 },
  bemVindo: { fontSize: 10, color: '#888' },
  userIcon: { width: 28, height: 28, borderRadius: 14, backgroundColor: '#C4B5FD' },
  nav: { flexDirection: 'row', justifyContent: 'center', gap: 24, paddingVertical: 8 },
  navItem: { fontSize: 13, fontWeight: 'bold', color: '#888', letterSpacing: 1 },
  navActive: { color: '#7B5EA7', textDecorationLine: 'underline' },
});

// ─── TELA 1: INÍCIO ───────────────────────────────────────
function InicioScreen() {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#fff' }}>
      <View style={s.section}>
        <Text style={s.title}>SOBRE O INDIGO</Text>
        <View style={s.imagePlaceholder}>
          <Text style={s.placeholderText}>ilustração</Text>
        </View>
        <View style={s.linhas}>
          <View style={s.linha} />
          <View style={s.linha} />
          <View style={s.linha} />
        </View>
        <View style={s.row}>
          <View style={s.smallImage} />
          <View style={{ flex: 1, gap: 6 }}>
            <Text style={s.subTitle}>LOCAL DA CAFETERIA</Text>
            <View style={s.linha} />
            <View style={s.linha} />
          </View>
        </View>
        <Text style={s.subTitle}>FEEDBACK DO CLIENTE</Text>
        <View style={s.feedbackRow}>
          <View style={{ flex: 1, gap: 6 }}>
            <View style={s.linha} />
            <View style={s.linha} />
            <View style={s.linha} />
          </View>
          <View style={s.smallImage} />
        </View>
      </View>
    </ScrollView>
  );
}

// ─── TELA 2: RECEITAS ─────────────────────────────────────
const receitas = [
  { id: 1, nome: 'BLUE MARSHMALLOW', ingredientes: ['Ervilha azul', 'Mel', 'Leite'], preparo: 'Aqueça uma xícara de leite até ficar bem quente, mas sem ferver.\n\nAdicione as flores de ervilha azul (blue pea) e deixe em infusão por alguns minutos, até o líquido ganhar um tom azul suave.\n\nCoe e misture uma colher de mel, mexendo bem até dissolver.' },
  { id: 2, nome: 'GALAXY MINT-TEA', ingredientes: ['Hortelã', 'Chá azul', 'Limão'], preparo: 'Prepare o chá azul com água quente.\n\nAdicione folhas de hortelã e deixe em infusão.\n\nEsprema algumas gotas de limão e veja a cor mudar.' },
  { id: 3, nome: 'DREAMIN BLUE', ingredientes: ['Borboleta azul', 'Água', 'Açúcar'], preparo: 'Ferva a água e adicione as flores de borboleta azul.\n\nAdoce com açúcar a gosto e sirva gelado.' },
  { id: 4, nome: 'GALA TEA', ingredientes: ['Chá branco', 'Baunilha', 'Leite de coco'], preparo: 'Misture o chá branco com leite de coco quente.\n\nAromatize com baunilha e sirva com gelo.' },
  { id: 5, nome: 'BUTTERFLY PEW', ingredientes: ['Ervilha borboleta', 'Gengibre', 'Mel'], preparo: 'Prepare a infusão de ervilha borboleta.\n\nAdicione gengibre ralado e mel a gosto.' },
  { id: 6, nome: 'FLOWERBED', ingredientes: ['Hibisco', 'Rosa', 'Água com gás'], preparo: 'Prepare chá de hibisco concentrado.\n\nMisture pétalas de rosa e complete com água com gás gelada.' },
];

function ReceitasScreen({ setScreen, setReceitaSelecionada }) {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#fff' }}>
      <View style={s.section}>
        <Text style={s.title}>NOSSAS RECEITAS</Text>
        {receitas.map((r) => (
          <TouchableOpacity key={r.id} style={s.receitaItem} onPress={() => { setReceitaSelecionada(r); setScreen('detalhe'); }}>
            <View style={s.receitaThumb} />
            <Text style={s.receitaNome}>{r.nome}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

// ─── TELA 3: DETALHE DA RECEITA ───────────────────────────
function DetalheScreen({ receita, setScreen }) {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#fff' }}>
      <View style={s.section}>
        <TouchableOpacity onPress={() => setScreen('receitas')} style={s.voltar}>
          <Text style={s.voltarText}>← Voltar</Text>
        </TouchableOpacity>
        <View style={s.detalheTop}>
          <View style={s.detalheThumb} />
          <View style={{ flex: 1 }}>
            <Text style={s.detalheNome}>{receita.nome}</Text>
          </View>
        </View>
        <Text style={s.secaoTitulo}>INGREDIENTES</Text>
        {receita.ingredientes.map((ing, i) => (
          <Text key={i} style={s.ingrediente}>{ing}</Text>
        ))}
        <Text style={s.secaoTitulo}>MODO DE PREPARO</Text>
        <Text style={s.preparo}>{receita.preparo}</Text>
      </View>
    </ScrollView>
  );
}

// ─── TELA 4: CONTATO ──────────────────────────────────────
function ContatoScreen() {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#fff' }}>
      <View style={s.section}>
        <Text style={s.title}>ENTRE EM CONTATO</Text>
        <View style={s.contatoCard}>
          {['WhatsApp', 'Instagram', 'E-mail'].map((c) => (
            <View key={c} style={s.contatoItem}>
              <View style={s.contatoIcon} />
              <TextInput style={s.contatoInput} placeholder={c} />
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

// ─── TELA 5: PERFIL ───────────────────────────────────────
function PerfilScreen() {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#fff' }}>
      <View style={s.section}>
        <View style={s.perfilFoto} />
        <Text style={s.perfilNome}>USUÁRIO</Text>
        <View style={s.perfilBotoes}>
          <TouchableOpacity style={s.perfilBtn}>
            <Text style={s.perfilBtnText}>configurações do usuário</Text>
          </TouchableOpacity>
          <TouchableOpacity style={s.perfilBtn}>
            <Text style={s.perfilBtnText}>editar</Text>
          </TouchableOpacity>
        </View>
        <Text style={s.secaoTitulo}>BIOGRAFIA</Text>
        <View style={s.linhas}>
          <View style={s.linha} />
          <View style={s.linha} />
          <View style={s.linha} />
        </View>
      </View>
    </ScrollView>
  );
}

// ─── APP PRINCIPAL ────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState('inicio');
  const [receitaSelecionada, setReceitaSelecionada] = useState(null);

  const renderScreen = () => {
    if (screen === 'inicio') return <InicioScreen />;
    if (screen === 'receitas') return <ReceitasScreen setScreen={setScreen} setReceitaSelecionada={setReceitaSelecionada} />;
    if (screen === 'detalhe') return <DetalheScreen receita={receitaSelecionada} setScreen={setScreen} />;
    if (screen === 'contato') return <ContatoScreen />;
    if (screen === 'perfil') return <PerfilScreen />;
    return <InicioScreen />;
  };

  const navScreen = ['detalhe'].includes(screen) ? 'receitas' : screen;

  return (
    <View style={{ flex: 1 }}>
      <Header screen={navScreen} setScreen={setScreen} />
      {renderScreen()}
    </View>
  );
}

// ─── ESTILOS GERAIS ───────────────────────────────────────
const s = StyleSheet.create({
  section: { padding: 16, gap: 12 },
  title: { fontSize: 22, fontWeight: 'bold', color: '#7B5EA7', textAlign: 'center', marginBottom: 8 },
  imagePlaceholder: { width: '100%', height: 160, backgroundColor: '#EDE9FE', borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  placeholderText: { color: '#9CA3AF', fontSize: 13 },
  smallImage: { width: 80, height: 80, backgroundColor: '#EDE9FE', borderRadius: 6 },
  linhas: { gap: 6 },
  linha: { height: 10, backgroundColor: '#E5E7EB', borderRadius: 4 },
  row: { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  feedbackRow: { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  subTitle: { fontSize: 12, fontWeight: 'bold', color: '#7B5EA7', marginBottom: 4 },
  receitaItem: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: '#F5F3FF', borderRadius: 8, padding: 10 },
  receitaThumb: { width: 50, height: 50, borderRadius: 8, backgroundColor: '#C4B5FD' },
  receitaNome: { fontSize: 13, fontWeight: 'bold', color: '#4C1D95', letterSpacing: 1 },
  voltar: { marginBottom: 8 },
  voltarText: { color: '#7B5EA7', fontSize: 14, fontWeight: 'bold' },
  detalheTop: { flexDirection: 'row', gap: 12, alignItems: 'center', backgroundColor: '#EDE9FE', borderRadius: 8, padding: 12 },
  detalheThumb: { width: 90, height: 90, borderRadius: 8, backgroundColor: '#C4B5FD' },
  detalheNome: { fontSize: 16, fontWeight: 'bold', color: '#5B21B6' },
  secaoTitulo: { fontSize: 14, fontWeight: 'bold', color: '#000', marginTop: 8 },
  ingrediente: { fontSize: 14, color: '#374151' },
  preparo: { fontSize: 13, color: '#374151', lineHeight: 22 },
  contatoCard: { backgroundColor: '#EDE9FE', borderRadius: 12, padding: 16, gap: 12 },
  contatoItem: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: '#fff', borderRadius: 8, padding: 10 },
  contatoIcon: { width: 24, height: 24, borderRadius: 12, backgroundColor: '#A78BFA' },
  contatoInput: { flex: 1, fontSize: 14, color: '#374151' },
  perfilFoto: { width: 100, height: 100, borderRadius: 8, backgroundColor: '#EDE9FE', alignSelf: 'center', borderWidth: 2, borderColor: '#C4B5FD' },
  perfilNome: { fontSize: 20, fontWeight: 'bold', textAlign: 'center', letterSpacing: 2 },
  perfilBotoes: { flexDirection: 'row', justifyContent: 'center', gap: 10 },
  perfilBtn: { backgroundColor: '#EDE9FE', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 6 },
  perfilBtnText: { fontSize: 12, color: '#5B21B6' },
});