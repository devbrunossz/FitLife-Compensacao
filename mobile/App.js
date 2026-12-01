import React, { useEffect, useMemo, useState } from 'react';
import {
  Alert, FlatList, KeyboardAvoidingView, Platform, SafeAreaView,
  ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StatusBar } from 'expo-status-bar';

const STORAGE_KEY = '@fitlife/workouts-v1';
const initialWorkouts = [
  { id: 'w1', name: 'Treino A — Superior', goal: 'Fortalecimento', days: 'Segunda e quinta', exercises: 'Supino, remada e desenvolvimento' },
  { id: 'w2', name: 'Treino B — Inferior', goal: 'Condicionamento', days: 'Terça e sexta', exercises: 'Agachamento, cadeira extensora e panturrilha' }
];

function Tab({ label, active, onPress }) {
  return <TouchableOpacity onPress={onPress} style={[styles.tab, active && styles.activeTab]}><Text style={[styles.tabText, active && styles.activeTabText]}>{label}</Text></TouchableOpacity>;
}
function PrimaryButton({ title, onPress, secondary = false }) {
  return <TouchableOpacity onPress={onPress} style={[styles.button, secondary && styles.secondaryButton]}><Text style={[styles.buttonText, secondary && styles.secondaryButtonText]}>{title}</Text></TouchableOpacity>;
}

export default function App() {
  const [tab, setTab] = useState('Início');
  const [workouts, setWorkouts] = useState(initialWorkouts);
  const [loaded, setLoaded] = useState(false);
  const [name, setName] = useState('');
  const [goal, setGoal] = useState('');
  const [days, setDays] = useState('');
  const [exercises, setExercises] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [studentName, setStudentName] = useState('Aluno FitLife');

  useEffect(() => {
    (async () => {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        if (saved) setWorkouts(JSON.parse(saved));
      } catch (error) {
        Alert.alert('Atenção', 'Não foi possível carregar os treinos salvos.');
      } finally { setLoaded(true); }
    })();
  }, []);

  useEffect(() => {
    if (loaded) AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(workouts)).catch(() => Alert.alert('Erro', 'Não foi possível salvar os treinos.'));
  }, [workouts, loaded]);

  const clearForm = () => { setName(''); setGoal(''); setDays(''); setExercises(''); setEditingId(null); };
  const saveWorkout = () => {
    if (!name.trim() || !goal.trim()) {
      Alert.alert('Campos obrigatórios', 'Informe pelo menos o nome do treino e o objetivo.');
      return;
    }
    const item = { id: editingId || `w${Date.now()}`, name: name.trim(), goal: goal.trim(), days: days.trim() || 'A definir', exercises: exercises.trim() || 'Exercícios a definir' };
    setWorkouts(current => editingId ? current.map(w => w.id === editingId ? item : w) : [item, ...current]);
    clearForm();
    Alert.alert('Sucesso', editingId ? 'Treino atualizado.' : 'Treino cadastrado.');
  };
  const editWorkout = item => { setEditingId(item.id); setName(item.name); setGoal(item.goal); setDays(item.days); setExercises(item.exercises); setTab('Treinos'); };
  const deleteWorkout = id => Alert.alert('Excluir treino', 'Deseja realmente excluir este treino?', [
    { text: 'Cancelar', style: 'cancel' },
    { text: 'Excluir', style: 'destructive', onPress: () => setWorkouts(current => current.filter(w => w.id !== id)) }
  ]);

  const countLabel = useMemo(() => `${workouts.length} treino(s) cadastrado(s)`, [workouts.length]);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="light" />
      <View style={styles.header}><Text style={styles.brand}>FIT<Text style={styles.brandAccent}>LIFE</Text></Text><Text style={styles.headerCaption}>SAÚDE • MOVIMENTO • CONSTÂNCIA</Text></View>
      <KeyboardAvoidingView style={styles.body} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          {tab === 'Início' && <>
            <Text style={styles.eyebrow}>BEM-VINDO(A)</Text><Text style={styles.title}>Olá, {studentName}!</Text>
            <Text style={styles.subtitle}>Seu progresso começa com um passo de cada vez.</Text>
            <View style={styles.hero}><Text style={styles.heroLabel}>SEU RESUMO</Text><Text style={styles.heroNumber}>{workouts.length}</Text><Text style={styles.heroText}>treinos cadastrados</Text></View>
            <Text style={styles.sectionTitle}>Atalhos</Text>
            <PrimaryButton title="Ver meus treinos" onPress={() => setTab('Treinos')} />
            <PrimaryButton title="Consultar agenda" secondary onPress={() => setTab('Agenda')} />
            <View style={styles.note}><Text style={styles.noteTitle}>Dica FitLife</Text><Text style={styles.noteText}>Respeite seus limites, mantenha a técnica correta e procure orientação profissional para montar seu treino.</Text></View>
          </>}

          {tab === 'Treinos' && <>
            <Text style={styles.eyebrow}>PLANEJAMENTO</Text><Text style={styles.title}>Meus treinos</Text><Text style={styles.subtitle}>{countLabel}. Os dados ficam salvos neste dispositivo.</Text>
            <View style={styles.formCard}><Text style={styles.sectionTitle}>{editingId ? 'Editar treino' : 'Cadastrar treino'}</Text>
              <TextInput style={styles.input} placeholder="Nome do treino *" value={name} onChangeText={setName} />
              <TextInput style={styles.input} placeholder="Objetivo *" value={goal} onChangeText={setGoal} />
              <TextInput style={styles.input} placeholder="Dias / horários" value={days} onChangeText={setDays} />
              <TextInput style={[styles.input, styles.multiline]} placeholder="Exercícios" value={exercises} onChangeText={setExercises} multiline />
              <PrimaryButton title={editingId ? 'Salvar alterações' : 'Adicionar treino'} onPress={saveWorkout} />
              {editingId && <PrimaryButton title="Cancelar edição" secondary onPress={clearForm} />}
            </View>
            {workouts.map(item => <View key={item.id} style={styles.workoutCard}>
              <Text style={styles.workoutName}>{item.name}</Text><Text style={styles.workoutMeta}>Objetivo: {item.goal}</Text><Text style={styles.workoutMeta}>Dias: {item.days}</Text><Text style={styles.workoutDescription}>{item.exercises}</Text>
              <View style={styles.actions}><TouchableOpacity onPress={() => editWorkout(item)}><Text style={styles.actionEdit}>Editar</Text></TouchableOpacity><TouchableOpacity onPress={() => deleteWorkout(item.id)}><Text style={styles.actionDelete}>Excluir</Text></TouchableOpacity></View>
            </View>)}
            {workouts.length === 0 && <Text style={styles.empty}>Nenhum treino cadastrado. Use o formulário acima para adicionar.</Text>}
          </>}

          {tab === 'Agenda' && <>
            <Text style={styles.eyebrow}>ORGANIZAÇÃO</Text><Text style={styles.title}>Agenda</Text><Text style={styles.subtitle}>Exemplo de rotina semanal. Ajuste os horários com a sua academia.</Text>
            {[['SEG','07:00','Musculação — Treino A'],['TER','18:00','Musculação — Treino B'],['QUA','07:30','Alongamento / mobilidade'],['QUI','18:00','Musculação — Treino A'],['SEX','07:00','Musculação — Treino B']].map(row => <View key={row[0]} style={styles.agendaRow}><View style={styles.dayBadge}><Text style={styles.dayText}>{row[0]}</Text></View><View style={{flex:1}}><Text style={styles.agendaTime}>{row[1]}</Text><Text style={styles.agendaActivity}>{row[2]}</Text></View></View>)}
            <Text style={styles.disclaimer}>Agenda demonstrativa: confirme a disponibilidade e a orientação com a academia.</Text>
          </>}

          {tab === 'Perfil' && <>
            <Text style={styles.eyebrow}>MINHA CONTA</Text><Text style={styles.title}>Perfil do aluno</Text><View style={styles.profileCircle}><Text style={styles.profileInitial}>{(studentName.trim()[0] || 'A').toUpperCase()}</Text></View>
            <Text style={styles.label}>Nome de exibição</Text><TextInput style={styles.input} value={studentName} onChangeText={setStudentName} placeholder="Seu nome" />
            <View style={styles.note}><Text style={styles.noteTitle}>Sobre este protótipo</Text><Text style={styles.noteText}>Esta versão é demonstrativa e salva os treinos localmente. Não possui autenticação real, sincronização em nuvem ou integração com sistemas de academias.</Text></View>
          </>}
        </ScrollView>
      </KeyboardAvoidingView>
      <View style={styles.nav}>{['Início','Treinos','Agenda','Perfil'].map(label => <Tab key={label} label={label} active={tab === label} onPress={() => { clearForm(); setTab(label); }} />)}</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:{flex:1,backgroundColor:'#F3F6FA'}, header:{backgroundColor:'#102A43',paddingHorizontal:22,paddingTop:18,paddingBottom:17}, brand:{fontSize:27,fontWeight:'900',letterSpacing:1,color:'#FFFFFF'},brandAccent:{color:'#39D0B0'},headerCaption:{color:'#B9CBD9',fontSize:9,letterSpacing:2,marginTop:3},body:{flex:1},content:{padding:20,paddingBottom:28},eyebrow:{color:'#168B79',fontSize:11,fontWeight:'800',letterSpacing:1.5,marginBottom:7},title:{fontSize:29,fontWeight:'800',color:'#102A43'},subtitle:{fontSize:14,color:'#60758A',lineHeight:21,marginTop:6,marginBottom:18},hero:{backgroundColor:'#102A43',borderRadius:18,padding:22,marginBottom:22},heroLabel:{color:'#AFC4D5',fontSize:11,fontWeight:'700',letterSpacing:1.2},heroNumber:{color:'#FFFFFF',fontSize:48,fontWeight:'900',marginTop:7},heroText:{color:'#D7E4ED',fontSize:14},sectionTitle:{fontSize:18,fontWeight:'800',color:'#102A43',marginBottom:12},button:{backgroundColor:'#168B79',padding:14,borderRadius:12,alignItems:'center',marginBottom:10},buttonText:{color:'#FFFFFF',fontWeight:'800',fontSize:14},secondaryButton:{backgroundColor:'#E1EBF2'},secondaryButtonText:{color:'#24445E'},note:{backgroundColor:'#E5F4F1',padding:16,borderRadius:14,marginTop:12},noteTitle:{fontWeight:'800',color:'#126B60',marginBottom:5},noteText:{color:'#3D6260',fontSize:13,lineHeight:19},formCard:{backgroundColor:'#FFFFFF',padding:16,borderRadius:16,marginBottom:18,borderWidth:1,borderColor:'#E3EAF0'},input:{backgroundColor:'#F7F9FB',borderWidth:1,borderColor:'#DCE5EC',borderRadius:10,paddingHorizontal:12,paddingVertical:12,marginBottom:10,fontSize:14,color:'#17324A'},multiline:{minHeight:70,textAlignVertical:'top'},workoutCard:{backgroundColor:'#FFFFFF',padding:16,borderRadius:15,marginBottom:12,borderWidth:1,borderColor:'#E3EAF0'},workoutName:{fontSize:16,fontWeight:'800',color:'#102A43',marginBottom:7},workoutMeta:{fontSize:13,color:'#5B7083',marginBottom:3},workoutDescription:{fontSize:13,color:'#344F64',marginTop:7,lineHeight:19},actions:{flexDirection:'row',gap:22,marginTop:13},actionEdit:{color:'#147C70',fontWeight:'800'},actionDelete:{color:'#C04444',fontWeight:'800'},empty:{color:'#667D90',textAlign:'center',padding:20},agendaRow:{backgroundColor:'#FFFFFF',borderRadius:14,padding:14,marginBottom:10,flexDirection:'row',alignItems:'center',gap:13,borderWidth:1,borderColor:'#E3EAF0'},dayBadge:{width:48,height:48,borderRadius:12,backgroundColor:'#DDF3EE',alignItems:'center',justifyContent:'center'},dayText:{fontWeight:'900',color:'#147C70'},agendaTime:{fontWeight:'800',color:'#102A43',fontSize:13},agendaActivity:{color:'#536B7F',fontSize:13,marginTop:3},disclaimer:{fontSize:12,color:'#77899A',lineHeight:18,marginTop:8},profileCircle:{width:88,height:88,borderRadius:44,backgroundColor:'#DDF3EE',alignItems:'center',justifyContent:'center',alignSelf:'center',marginVertical:20},profileInitial:{fontSize:36,fontWeight:'900',color:'#147C70'},label:{fontSize:13,fontWeight:'700',color:'#40596E',marginBottom:7},nav:{flexDirection:'row',backgroundColor:'#FFFFFF',borderTopWidth:1,borderTopColor:'#E1E8EE',paddingVertical:9,paddingHorizontal:7},tab:{flex:1,paddingVertical:10,alignItems:'center',borderRadius:10},activeTab:{backgroundColor:'#E1F3EF'},tabText:{fontSize:11,color:'#6B7F90',fontWeight:'700'},activeTabText:{color:'#147C70'}
});
