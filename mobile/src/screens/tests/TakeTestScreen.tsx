import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { ScreenShell } from '../ScreenShell';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { colors } from '../../theme';
import { spacing } from '../../theme/spacing';
import { typography } from '../../theme/typography';
import { useSession } from '../../state/session';

type Question = {
  id: string;
  text: string;
  options: string[];
  correctIndex: number;
};

export function TakeTestScreen() {
  const { setLastTestScore } = useSession();
  const questions = useMemo<Question[]>(
    () => [
      {
        id: 'q1',
        text: 'Solve: 2x + 3 = 11. What is x?',
        options: ['2', '3', '4', '5'],
        correctIndex: 2,
      },
      {
        id: 'q2',
        text: 'Which part of speech is “quickly”?',
        options: ['Noun', 'Verb', 'Adjective', 'Adverb'],
        correctIndex: 3,
      },
    ],
    []
  );

  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);

  const q = questions[index];

  const isCorrect = submitted && selected === q.correctIndex;

  return (
    <ScreenShell>
      <View style={styles.container}>
        <Card>
          <Text style={styles.meta}>Question {index + 1} of {questions.length}</Text>
          <Text style={styles.qText}>{q.text}</Text>

          <View style={{ marginTop: spacing.md, gap: spacing.sm }}>
            {q.options.map((opt, i) => {
              const isSelected = selected === i;
              const showCorrect = submitted && i === q.correctIndex;
              const showWrong = submitted && isSelected && i !== q.correctIndex;

              return (
                <Pressable
                  key={opt}
                  onPress={() => {
                    if (submitted) return;
                    setSelected(i);
                  }}
                  style={({ pressed }) => [
                    styles.option,
                    isSelected && { borderColor: colors.primary, backgroundColor: '#E3F2FD' },
                    showCorrect && { borderColor: colors.success, backgroundColor: '#ECFDF5' },
                    showWrong && { borderColor: colors.danger, backgroundColor: '#FFF1F2' },
                    pressed && !submitted && { opacity: 0.9 },
                  ]}
                >
                  <Text style={styles.optionText}>{opt}</Text>
                </Pressable>
              );
            })}
          </View>

          {submitted ? (
            <Text style={[styles.feedback, { color: isCorrect ? colors.success : colors.danger }]}>
              {isCorrect ? 'Correct!' : 'Incorrect. Review the explanation in Practice mode.'}
            </Text>
          ) : null}

          <View style={{ marginTop: spacing.lg, flexDirection: 'row', gap: spacing.sm }}>
            <Button
              title={submitted ? 'Next' : 'Submit'}
              onPress={() => {
                if (!submitted) {
                  setSubmitted(true);
                  return;
                }

                const wasCorrect = selected === q.correctIndex;
                const nextCorrect = correctCount + (wasCorrect ? 1 : 0);
                const nextIndex = index + 1;

                if (nextIndex >= questions.length) {
                  const score = Math.round((nextCorrect / questions.length) * 100);
                  setLastTestScore(score);
                  setIndex(0);
                  setCorrectCount(0);
                  setSubmitted(false);
                  setSelected(null);
                  return;
                }

                setSubmitted(false);
                setSelected(null);
                setCorrectCount(nextCorrect);
                setIndex(nextIndex);
              }}
              style={{ flex: 1 }}
            />
            <Button
              title="Quit"
              variant="secondary"
              onPress={() => {
                setIndex(0);
                setCorrectCount(0);
                setSubmitted(false);
                setSelected(null);
              }}
              style={{ flex: 1 }}
            />
          </View>
        </Card>
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.xl,
  },
  meta: {
    color: colors.textMuted,
    fontSize: typography.size.sm,
  },
  qText: {
    marginTop: spacing.sm,
    color: colors.text,
    fontSize: typography.size.lg,
    lineHeight: 26,
    fontFamily: typography.fontFamily.semiBold,
  },
  option: {
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: '#FFFFFF',
  },
  optionText: {
    color: colors.text,
    fontSize: typography.size.md,
  },
  feedback: {
    marginTop: spacing.md,
    fontSize: typography.size.md,
    fontFamily: typography.fontFamily.semiBold,
  },
});
