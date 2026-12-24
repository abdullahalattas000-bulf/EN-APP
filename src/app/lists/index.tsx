import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

import { AText, Button, Card, CardTitle, Chip, EText, Heading, IconButton, Row, Screen } from '@/components/ui';

import { Colors, Palette, Radius, Spacing } from '@/constants/theme';
import { speak } from '@/lib/speech';
import { addWord, createList, DEFAULT_LIST_ID, deleteList, removeWord, renameList, useAppState } from '@/lib/store';
import { normalizeWord } from '@/lib/text';
import { translate, TranslationError } from '@/lib/translate';

export default function Lists() {
  const lists = useAppState((s) => s.lists);
  const words = useAppState((s) => s.words);
  const [listId, setListId] = useState(DEFAULT_LIST_ID);
  const [newName, setNewName] = useState('');
  const [editing, setEditing] = useState(false);
  const [editName, setEditName] = useState('');

  const [addingWord, setAddingWord] = useState(false);
  const [wordEn, setWordEn] = useState('');
  const [wordAr, setWordAr] = useState('');
  const [wordSentence, setWordSentence] = useState('');
  const [trLoading, setTrLoading] = useState(false);
  const [wordMsg, setWordMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const current = lists.find((l) => l.id === listId) ?? lists[0];
  const listWords = words.filter((w) => w.listId === current.id);
  const showAddForm = addingWord || listWords.length === 0;

  const onCreate = () => {
    if (!newName.trim()) return;
    setListId(createList(newName));
    setNewName('');
  };

  const onAutoTranslate = async () => {
    const clean = wordEn.trim();
    if (!clean) return;
    setWordMsg(null);
    setTrLoading(true);
    try {
      const tr = await translate(clean, 'word');
      setWordAr(tr);
    } catch (e) {
      setWordMsg({
        ok: false,
        text: e instanceof TranslationError ? e.message : 'ما قدرنا نترجمها تلقائيًا، تقدر تكتب الترجمة يدويًا.',
      });
    } finally {
      setTrLoading(false);
    }
  };

  const onAddWord = () => {
    const cleanEn = wordEn.trim();
    const cleanAr = wordAr.trim();
    if (!cleanEn || !cleanAr) return;
    const norm = normalizeWord(cleanEn);
    const exists = listWords.some((w) => normalizeWord(w.word) === norm);
    if (exists) {
      setWordMsg({ ok: false, text: `الكلمة «${cleanEn}» موجودة مسبقًا في «${current.name}».` });
      return;
    }
    addWord({
      listId: current.id,
      word: cleanEn,
      translation: cleanAr,
      sentence: wordSentence.trim(),
      sourceTitle: 'إضافة يدوية',
    });
    setWordEn('');
    setWordAr('');
    setWordSentence('');
    setWordMsg({ ok: true, text: `تمت إضافة «${cleanEn}» إلى «${current.name}».` });
  };

  return (
    <Screen>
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
              setWordMsg(null);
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
            {listWords.length > 0 ? (
              <Button
                small
                variant={addingWord ? 'secondary' : 'primary'}
                icon={addingWord ? 'x' : 'plus'}
                title={addingWord ? 'إغلاق' : 'أضف كلمة'}
                onPress={() => {
                  setAddingWord((v) => !v);
                  setWordMsg(null);
                }}
              />
            ) : null}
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

      {showAddForm ? (
        <Card>
          <CardTitle icon="plus" color={Palette.lavender}>أضف كلمتك الخاصة</CardTitle>
          <Row>
            <TextInput
              value={wordEn}
              onChangeText={(t) => {
                setWordEn(t);
                if (wordMsg) setWordMsg(null);
              }}
              placeholder="الكلمة بالإنقليزي (مثلاً: resilient)"
              placeholderTextColor={Colors.muted}
              autoCapitalize="none"
              autoCorrect={false}
              style={[styles.input, styles.inputLtr]}
            />
            <Button
              small
              variant="secondary"
              icon="languages"
              title="ترجم"
              onPress={onAutoTranslate}
              loading={trLoading}
              disabled={!wordEn.trim()}
            />
          </Row>
          <TextInput
            value={wordAr}
            onChangeText={(t) => {
              setWordAr(t);
              if (wordMsg) setWordMsg(null);
            }}
            placeholder="الترجمة بالعربي"
            placeholderTextColor={Colors.muted}
            style={styles.input}
            onSubmitEditing={onAddWord}
          />
          <TextInput
            value={wordSentence}
            onChangeText={setWordSentence}
            placeholder="جملة مثال بالإنجليزي (اختياري)"
            placeholderTextColor={Colors.muted}
            style={[styles.input, styles.inputLtr]}
            onSubmitEditing={onAddWord}
          />
          <Row style={{ justifyContent: 'space-between' }}>
            <Button
              icon="plus"
              title={`أضف إلى «${current.name}»`}
              onPress={onAddWord}
              disabled={!wordEn.trim() || !wordAr.trim()}
            />
          </Row>
          {wordMsg ? (
            <AText style={{ color: wordMsg.ok ? Palette.lime : Palette.coral, fontSize: 14 }}>{wordMsg.text}</AText>
          ) : null}
        </Card>
      ) : null}

      {listWords.length > 0 ? (
        <Button
          icon="layers"
          title={`راجع «${current.name}»`}
          onPress={() => router.push({ pathname: '/cards/review', params: { list: current.id } })}
        />
      ) : null}

      {listWords.length === 0 ? (
        <AText style={styles.muted}>القائمة فاضية. أضف كلمتك فوق، أو افتح أي نص قراءة واضغط على أي كلمة.</AText>
      ) : null}

      {listWords.map((w) => (
        <Card key={w.id}>
          <View style={styles.wordRow}>
            <EText style={styles.word}>{w.word}</EText>
            <IconButton icon="volume-2" label={`اسمع ${w.word}`} onPress={() => speak(w.word)} />
            <IconButton icon="trash-2" label={`حذف ${w.word}`} variant="ghost" onPress={() => removeWord(w.id)} />
          </View>
          <AText style={styles.translation}>{w.translation}</AText>
          {w.sentence.trim() ? <EText style={styles.sentence}>{w.sentence}</EText> : null}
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
  inputLtr: {
    textAlign: 'left',
  },
});
