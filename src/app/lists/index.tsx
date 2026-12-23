import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

import { AText, Button, Card, Chip, EText, Heading, IconButton, Row, Screen } from '@/components/ui';

import { Colors, Palette, Radius, Spacing } from '@/constants/theme';
import { speak } from '@/lib/speech';
import { createList, DEFAULT_LIST_ID, deleteList, removeWord, renameList, useAppState } from '@/lib/store';

export default function Lists() {
  const lists = useAppState((s) => s.lists);
  const words = useAppState((s) => s.words);
  const [listId, setListId] = useState(DEFAULT_LIST_ID);
  const [newName, setNewName] = useState('');
  const [editing, setEditing] = useState(false);
  const [editName, setEditName] = useState('');

  const current = lists.find((l) => l.id === listId) ?? lists[0];
  const listWords = words.filter((w) => w.listId === current.id);

  const onCreate = () => {
    if (!newName.trim()) return;
    setListId(createList(newName));
    setNewName('');
  };

  return (
    <Screen withNav>
      <Heading sub={`${words.length} كلمة في ${lists.length} قوائم`}>قوائمي</Heading>
      <Row>
        {lists.map((l) => (
          <Chip
            key={l.id}
            label={`${l.name} (${words.filter((w) => w.listId === l.id).length})`}
            selected={l.id === current.id}
            onPress={() => {
              setListId(l.id);
              setEditing(false);
            }}
          />
        ))}
      </Row>
      <Row>
        <TextInput
          value={newName}
          onChangeText={setNewName}
          placeholder="اسم قائمة جديدة"
         placeholderTextColor={Colors.muted}
         style={styles.input}
          onSubmitEditing={onCreate}
        />
        <Button small icon="plus" title="إنشاء" onPress={onCreate} disabled={!newName.trim()} />
      </Row>

      <Row style={{ justifyContent: 'space-between' }}>
        {editing ? (
          <Row style={{ flex: 1 }}>
            <TextInput value={editName} onChangeText={setEditName} style={styles.input} autoFocus />
            <Button
              small
              title="حفظ"
              onPress={() => {
                if (editName.trim()) renameList(current.id, editName);
                setEditing(false);
              }}
            />
          </Row>
        ) : (
          <AText style={styles.h2}>{current.name}</AText>
        )}
        {!editing ? (
          <Row>
            <Button
              small
              variant="ghost"
              title="تعديل الاسم"
              onPress={() => {
                setEditName(current.name);
                setEditing(true);
              }}
            />
            {current.id !== DEFAULT_LIST_ID ? (
              <Button
                small
                variant="danger"
                title="حذف القائمة"
                onPress={() => {
                  deleteList(current.id);
                  setListId(DEFAULT_LIST_ID);
                }}
              />
            ) : null}
          </Row>
        ) : null}
      </Row>

      {listWords.length > 0 ? (
        <Button
          icon="layers"
          title={`راجع «${current.name}»`}
          onPress={() => router.push({ pathname: '/cards/review', params: { list: current.id } })}
        />
      ) : null}

      {listWords.length === 0 ? (
        <AText style={styles.muted}>القائمة فاضية. افتح نص قراءة واضغط على أي كلمة وأضفها هنا.</AText>
      ) : null}

      {listWords.map((w) => (
        <Card key={w.id}>
          <View style={styles.wordRow}>
            <EText style={styles.word}>{w.word}</EText>
            <IconButton icon="volume-2" label={`اسمع ${w.word}`} onPress={() => speak(w.word)} />
            <IconButton icon="trash-2" label={`حذف ${w.word}`} variant="ghost" onPress={() => removeWord(w.id)} />
          </View>
          <AText style={styles.translation}>{w.translation}</AText>
          <EText style={styles.sentence}>{w.sentence}</EText>
          {w.sourceTitle ? <AText style={styles.source}>من: {w.sourceTitle}</AText> : null}
        </Card>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  h2: { fontSize: 20, fontWeight: '700' },
  muted: { color: Colors.muted, fontSize: 14 },
  wordRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  word: { flex: 1, fontSize: 24, lineHeight: 36, fontWeight: '700' },
  translation: { fontSize: 19, lineHeight: 30, fontWeight: '600', color: Palette.yellow },
  source: { fontSize: 13, lineHeight: 20, color: Colors.muted },
  sentence: { fontSize: 16, lineHeight: 26, color: Colors.body },
  input: {
    flex: 1,
    minWidth: 160,
    backgroundColor: Colors.card,
    color: Colors.text,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    textAlign: 'right',
    fontSize: 16,
  },
});
