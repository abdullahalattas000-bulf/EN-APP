import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

import { AText, Button, Card, Chip, EText, Heading, Row, Screen } from '@/components/ui';
import { ScrollView } from 'react-native';

import { Accents, Colors, Palette, Radius, Spacing } from '@/constants/theme';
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
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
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
      </ScrollView>
      <Row>
        <TextInput
          value={newName}
          onChangeText={setNewName}
          placeholder="اسم قائمة جديدة"
          style={styles.input}
          onSubmitEditing={onCreate}
        />
        <Button small title="+ إنشاء" onPress={onCreate} disabled={!newName.trim()} />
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
          title={`🃏 راجع «${current.name}» كفلاش كاردز`}
          onPress={() => router.push({ pathname: '/cards/review', params: { list: current.id } })}
        />
      ) : null}

      {listWords.length === 0 ? (
        <AText style={styles.muted}>القائمة فاضية. افتح نص قراءة واضغط على أي كلمة وأضفها هنا.</AText>
      ) : null}

      {listWords.map((w, i) => {
        const c = Accents[i % Accents.length];
        return (
          <Card key={w.id} color={c.bg}>
            <Row style={{ justifyContent: 'space-between' }}>
              <Row>
                <EText style={[styles.word, { color: c.fg }]}>{w.word}</EText>
                <Button small variant="dark" title="🔊" onPress={() => speak(w.word)} />
              </Row>
              <Button small variant="dark" title="حذف" onPress={() => removeWord(w.id)} />
            </Row>
            <AText style={[styles.translation, { color: c.fg }]}>{w.translation}</AText>
            <View style={styles.sentenceBox}>
              <EText style={styles.sentence}>{w.sentence}</EText>
            </View>
            {w.sourceTitle ? <AText style={[styles.source, { color: c.fg }]}>من: {w.sourceTitle}</AText> : null}
          </Card>
        );
      })}
    </Screen>
  );
}

const styles = StyleSheet.create({
  h2: { fontSize: 20, fontWeight: '700' },
  muted: { color: Colors.muted, fontSize: 14 },
  chips: { flexDirection: 'row-reverse', gap: Spacing.sm, paddingVertical: 2, flexGrow: 1 },
  word: { fontSize: 24, fontWeight: '800' },
  translation: { fontSize: 19, fontWeight: '700' },
  source: { fontSize: 13, opacity: 0.75 },
  sentenceBox: { backgroundColor: Palette.white, borderRadius: Radius.md, padding: Spacing.md },
  sentence: { fontSize: 15, lineHeight: 24, color: Palette.ink },
  input: {
    flex: 1,
    minWidth: 160,
    backgroundColor: Colors.card,
    color: Colors.text,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.pill,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    textAlign: 'right',
    fontSize: 16,
  },
});
