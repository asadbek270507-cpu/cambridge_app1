// screens/ManageScreen.js
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { Appbar } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import {useUser} from '../hooks/useUser';              // <-- default import

const windowWidth = Dimensions.get('window').width;

const categories = [
  { id: 'grammar', name: 'Grammar' },
  { id: 'ielts', name: 'IELTS' },
  { id: 'multilevel', name: 'Multilevel' },
];

const grammarLevels = [
  { level: 'Beginner and Elementary' },
  { level: 'Pre-Intermediate' },
  { level: 'Intermediate' },
  { level: 'Advanced' },
];

const ieltsLevels = [
  { level: 'IELTS LISTENING' }, { level: 'IELTS READING' },
  { level: 'IELTS SPEAKING' },  { level: 'IELTS WRITING' },
];

const listeningcategories = [
  { level: 'Listening Part 1' }, { level: 'Listening Part 2' },
  { level: 'Listening Part 3' }, { level: 'Listening Part 4' },
];

const readingcategories  = [
  { level: 'Reading Passage 1' }, { level: 'Reading Passage 2' }, { level: 'Reading Passage 3' },
];

const speakingcategories = [
  { level: 'Speaking Part 1' }, { level: 'Speaking Part 2' }, { level: 'Speaking Part 3' },
];

const writingcategories  = [
  { level: 'Writing Task 1' }, { level: 'Writing Task 2' },
];

const multilevel = [
  { level: 'MULTI LEVEL LISTENING' },
  { level: 'MULTI LEVEL READING' },
  { level: 'MULT LEVEL SPEAKING' },
  { level: 'MULTI LEVEL WRITING' },
];

const multilevellisteningcategories = [
  { level: 'Listening Part 1' }, { level: 'Listening Part 2' },
  { level: 'Listening Part 3' }, { level: 'Listening Part 4' },
  { level: 'Listening Part 5' }, { level: 'Listening Part 6' },
];

const multilevelreadingcategories = [
  { level: 'Reading Passage 1' }, { level: 'Reading Passage 2' },
  { level: 'Reading Passage 3' }, { level: 'Reading Passage 4' },
  { level: 'Reading Passage 5' },
];

const multilevelspeakingcategories = [
  { level: 'Speaking Part 1' }, { level: 'Speaking Part 2' }, { level: 'Speaking Part 3' },
];

const multilevelwritingcategories = [
  { level: 'Writing Task 1' }, { level: 'Writing Task 2' }, { level: 'Writing Task 3' },
];

export default function ManageScreen() {
  const navigation = useNavigation();
  const { role, loading } = useUser();

  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedLevel, setSelectedLevel] = useState(null);

  const navigateToCreate = (category, level) => {
    navigation.navigate('CreateLesson', { category, level });
  };

  const renderLevels = (levels) =>
    levels.map(({ level }) => (
      <TouchableOpacity
        key={level}
        style={styles.levelButton}
        onPress={() => {
          if (selectedCategory === 'grammar') {
            // Grammar: darhol CreateLesson
            navigateToCreate('grammar', level);
          } else {
            // IELTS / Multilevel: avval bo‘limni tanlaydi, keyin sublevel
            setSelectedLevel(level);
          }
        }}
      >
        <Text style={styles.levelText}>{level}</Text>
      </TouchableOpacity>
    ));

  const renderSubLevels = (subs) =>
    subs.map(({ level }) => (
      <TouchableOpacity
        key={level}
        style={styles.levelButton}
        onPress={() => navigateToCreate(selectedCategory, level)}
      >
        <Text style={styles.levelText}>{level}</Text>
      </TouchableOpacity>
    ));

  const renderContent = () => {
    if (!selectedCategory) {
      return categories.map((cat) => (
        <TouchableOpacity
          key={cat.id}
          style={styles.levelButton}
          onPress={() => { setSelectedCategory(cat.id); setSelectedLevel(null); }}
        >
          <Text style={styles.levelText}>{cat.name}</Text>
        </TouchableOpacity>
      ));
    }

    if (selectedCategory === 'grammar') return renderLevels(grammarLevels);

    if (selectedCategory === 'ielts') {
      if (!selectedLevel) return renderLevels(ieltsLevels);
      switch (selectedLevel) {
        case 'IELTS LISTENING':  return renderSubLevels(listeningcategories);
        case 'IELTS READING':    return renderSubLevels(readingcategories);
        case 'IELTS SPEAKING':   return renderSubLevels(speakingcategories);
        case 'IELTS WRITING':    return renderSubLevels(writingcategories);
        default: return null;
      }
    }

    if (selectedCategory === 'multilevel') {
      if (!selectedLevel) return renderLevels(multilevel);
      switch (selectedLevel) {
        case 'MULTI LEVEL LISTENING': return renderSubLevels(multilevellisteningcategories);
        case 'MULTI LEVEL READING':   return renderSubLevels(multilevelreadingcategories);
        case 'MULT LEVEL SPEAKING':   return renderSubLevels(multilevelspeakingcategories);
        case 'MULTI LEVEL WRITING':   return renderSubLevels(multilevelwritingcategories);
        default: return null;
      }
    }

    return null;
  };

  const getHeaderTitle = () => {
    if (!selectedCategory) return 'Manage Lessons';
    if (selectedCategory && !selectedLevel) return selectedCategory.toUpperCase();
    if (selectedLevel) return selectedLevel;
    return 'Manage Lessons';
  };

  const handleBack = () => {
    if (selectedLevel) setSelectedLevel(null);
    else if (selectedCategory) setSelectedCategory(null);
  };

  if (loading) return null;
  if (!(role === 'admin' || role === 'teacher')) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Text>Only admin/teacher can upload lessons.</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#f8fafc' }}>
      <Appbar.Header style={{ backgroundColor: '#1349c7' }}>
        {(selectedCategory || selectedLevel) ? (
          <Appbar.BackAction color="#fff" onPress={handleBack} />
        ) : null}
        <Appbar.Content title={getHeaderTitle()} titleStyle={{ color: '#fff' }} />
        {/* Bu ekranda + kerak emas — CreateLesson sahifasida bor */}
      </Appbar.Header>

      <ScrollView contentContainerStyle={styles.container}>
        {renderContent()}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { paddingVertical: 20, paddingHorizontal: windowWidth < 400 ? 12 : 20, flexGrow: 1 },
  levelButton: { backgroundColor: '#ac0606', paddingVertical: 18, paddingHorizontal: 20, borderRadius: 10, marginBottom: 14 },
  levelText: { fontSize: 18, color: '#fff', fontWeight: '600', textAlign: 'center' },
});
