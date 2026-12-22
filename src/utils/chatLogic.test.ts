import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildInitialMessages,
  createUserMessage,
  formatTime,
  getDisplayText,
  hasOfflineTranslation,
  toggleMessageTranslation,
  validateMessageText,
} from './chatLogic';

test('buildInitialMessages returns the 5 exact sample messages with alignments', () => {
  const messages = buildInitialMessages();
  assert.equal(messages.length, 5);

  assert.equal(messages[0].sender, 'Ravi');
  assert.equal(messages[0].isMe, false);
  assert.equal(messages[0].englishText, 'Good morning!');
  assert.equal(messages[0].teluguText, 'శుభోదయం!');

  assert.equal(messages[1].sender, 'Me');
  assert.equal(messages[1].isMe, true);
  assert.equal(messages[1].englishText, 'How are you?');
  assert.equal(messages[1].teluguText, 'మీరు ఎలా ఉన్నారు?');

  assert.equal(messages[2].sender, 'Ravi');
  assert.equal(messages[2].isMe, false);
  assert.equal(messages[2].englishText, 'I am fine, thank you.');
  assert.equal(messages[2].teluguText, 'నేను బాగున్నాను, ధన్యవాదాలు.');

  assert.equal(messages[3].sender, 'Ravi');
  assert.equal(messages[3].isMe, false);
  assert.equal(messages[3].englishText, 'Are you coming to the meeting?');
  assert.equal(messages[3].teluguText, 'మీరు సమావేశానికి వస్తున్నారా?');

  assert.equal(messages[4].sender, 'Me');
  assert.equal(messages[4].isMe, true);
  assert.equal(messages[4].englishText, 'Yes, I will be there at 10.');
  assert.equal(messages[4].teluguText, 'అవును, నేను 10 గంటలకు అక్కడ ఉంటాను.');
});

test('validateMessageText rejects empty and whitespace-only input', () => {
  assert.equal(validateMessageText('').valid, false);
  assert.equal(validateMessageText('     ').valid, false);
  assert.equal(validateMessageText('\n\t  ').valid, false);
  const ok = validateMessageText('  See you at 10!  ');
  assert.equal(ok.valid, true);
  assert.equal(ok.cleaned, 'See you at 10!');
});

test('createUserMessage builds right-aligned message without translation requirement', () => {
  assert.equal(createUserMessage('   '), null);
  const fixedDate = new Date(2026, 11, 21, 14, 5);
  const msg = createUserMessage('On my way!', fixedDate, 'custom-id');
  assert.ok(msg);
  assert.equal(msg.sender, 'Me');
  assert.equal(msg.isMe, true);
  assert.equal(msg.englishText, 'On my way!');
  assert.equal(msg.teluguText, null);
  assert.equal(hasOfflineTranslation(msg), false);
  assert.equal(msg.timestamp, '2:05 PM');
});

test('toggleMessageTranslation flips English to Telugu and back offline', () => {
  const initial = buildInitialMessages();
  assert.equal(getDisplayText(initial[0]), 'Good morning!');

  const translated = toggleMessageTranslation(initial, '1');
  assert.equal(getDisplayText(translated[0]), 'శుభోదయం!');
  assert.equal(getDisplayText(translated[1]), 'How are you?');

  const reverted = toggleMessageTranslation(translated, '1');
  assert.equal(getDisplayText(reverted[0]), 'Good morning!');
});

test('toggleMessageTranslation leaves newly sent messages unchanged', () => {
  const userMsg = createUserMessage('Hello Ravi', new Date(2026, 0, 1, 9, 0), 'u1')!;
  const afterToggle = toggleMessageTranslation([userMsg], 'u1');
  assert.equal(afterToggle[0].showTelugu, false);
  assert.equal(getDisplayText(afterToggle[0]), 'Hello Ravi');
});

test('formatTime handles midnight and noon cleanly', () => {
  assert.equal(formatTime(new Date(2026, 0, 1, 0, 5)), '12:05 AM');
  assert.equal(formatTime(new Date(2026, 0, 1, 12, 30)), '12:30 PM');
  assert.equal(formatTime(new Date(2026, 0, 1, 9, 42)), '9:42 AM');
});
