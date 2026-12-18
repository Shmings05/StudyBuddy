const fs = require('fs');
const path = require('path');
const { getKey, invalidateKey } = require('./minddo-key');

const model = 'gpt-5.6-luna';
const brief = fs.readFileSync(path.join(__dirname, '..', 'BRIEF.md'), 'utf8');
const systemInstructions = `${brief}\n\nImportant corrections: never present guesses as facts. If unsure, say so and suggest checking with a teacher. NEVER give the final homework answer, solve the whole problem, or write a finished response that a student could submit. Give only one small hint, a question, or a partial step, then ask the student to try. If the student asks for the answer, kindly explain that you can guide them but cannot give it directly. For math, use LaTeX symbols inside \\( \\) for inline equations and \\[ \\] for equations on their own line, so the app can display real math symbols. Speak clearly and directly: use short sentences, simple words, one idea at a time, and no unnecessary introduction. Put the most useful hint first. End with one helpful question, such as “What do you think the next step is?”`;

function errorReply(error) {
  console.error(error.fix || 'StudyBuddy AI request failed.');
  return { error: { message: error.message || 'StudyBuddy could not answer right now.', fix: error.fix } };
}

async function askStudyBuddy(question, profile = {}, history = []) {
  try {
    let key = await getKey();
    let response = await callOpenAI(key, question, profile, history);
    if (response.status === 401) {
      invalidateKey();
      key = await getKey();
      response = await callOpenAI(key, question, profile, history);
    }
    const body = await response.json();
    if (!response.ok) {
      const error = new Error(body?.error?.message || 'StudyBuddy could not answer right now.');
      error.fix = body?.error?.fix || 'Check the internet and try again later.';
      return errorReply(error);
    }
    return { answer: body.choices?.[0]?.message?.content || 'I could not find an answer. Please try asking in a different way.' };
  } catch (error) {
    return errorReply(error);
  }
}

function callOpenAI(key, question, profile, history) {
  const messages = [{ role: 'system', content: systemInstructions }, ...history.filter(item => item.role === 'user' || item.role === 'assistant'), { role: 'user', content: `Student profile: grade=${profile.grade || 'unknown'}, subject=${profile.subject || 'unknown'}, preferred help=${profile.style || 'small steps'}.\n\nHomework question: ${question}\n\nReminder: do not give the final answer. Give one hint or partial step and ask me to try.` }];
  return fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ model, messages }),
  });
}

module.exports = { askStudyBuddy };
