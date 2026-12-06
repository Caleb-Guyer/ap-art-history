import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {ALL_WORKS, collectionWorks, collectionForWork, RECOMMENDATIONS, shortDetail} from '../dist/data.js';
import {
  checkAnswer, choiceIsCorrect, defaultStore, finishQuiz, makeChoices, makeQuiz,
  makeStudyQuestions, quizScore, sanitizeStore, signedDateIntervals, studyFields
} from '../dist/engine.js';
import {checkDate} from '../dist/dates.js';

const key = 'new-spain-baroque';
const works = collectionWorks(key);
const ids = [81,82,85,86,87,88,89,90,91,92,93,94,95,96,97,99];

test('the two quiz years appear in practice and earn date credit on every Baroque work', () => {
  for(const work of works) {
    const answer = [81,82,85,86,87,88].includes(work.id) ? '1590 CE' : '1700 CE';
    assert.deepEqual(RECOMMENDATIONS[work.id],{field:'date',answer});
    assert.equal(checkAnswer(work,'date',answer).status,'correct');
    assert.equal(makeChoices(work,'recommendation',Math.random,key).answer,answer);
  }
});

test('an earlier recommendation deck resumes with the new years and retains unrelated progress', () => {
  const questions = makeStudyQuestions({ids:[86],focus:'best_quiz',mode:'choice',collection:key});
  questions[2] = {id:86,field:'recommendation',answer:'Rubens',options:['Rubens','Rembrandt','Vermeer','Bernini']};
  const study = {focus:'best_quiz',mode:'choice',queue:[86,86,86],questions,index:2,revealed:true,
    responses:{0:questions[0].answer,2:'Rubens'},ratings:{0:true,2:true},correct:2};
  const clean = sanitizeStore({...defaultStore(),collection:key,study});
  assert.equal(clean.study.index,2);
  assert.deepEqual(clean.study.questions.slice(0,2),questions.slice(0,2));
  assert.equal(clean.study.questions[2].answer,'1590 CE');
  assert.equal(clean.study.revealed,false);
  assert.equal(clean.study.responses[0],questions[0].answer);
  assert.equal(clean.study.retiredQuestions[0].response,'Rubens');
  assert.deepEqual(sanitizeStore(clean).study,clean.study);
});

test('submissions from the previous quiz still earn credit for the artist they gave', () => {
  for(const mode of ['type','choice']) {
    const quiz = makeQuiz({ids:[86],count:1,mode,factField:'recommendation',collection:key});
    delete quiz.recommendationVersion;
    const question = quiz.questions[0];
    if(mode==='choice') question.choices.recommendation = {
      answer:'Rubens',options:['Rubens','Rembrandt','Vermeer','Bernini']
    };
    quiz.answers[86].fact = 'Rubens';
    const saved = sanitizeStore({...defaultStore(),collection:key,quiz}).quiz;
    assert.equal(saved.answers[86].factField,'location');
    assert.equal(saved.answers[86].fact,'Rubens');
    if(mode==='choice') assert.ok(saved.questions[0].choices.location.options.includes('Rubens'));
    assert.equal(finishQuiz(saved).grades[86].fact,true);
  }
});

test('the confirmed Baroque set has 16 unique works and 27 assigned College Board images', async () => {
  assert.deepEqual(works.map(w=>w.id), ids);
  assert.equal(new Set(ALL_WORKS.map(w=>w.id)).size, ALL_WORKS.length);
  const manifest = JSON.parse(await readFile(new URL('../dist/images/sources.json', import.meta.url)));
  const images = manifest.images.filter(row=>ids.includes(row.work));
  assert.equal(images.length, 27);
  for(const work of works) {
    assert.equal(collectionForWork(work.id), key);
    assert.equal(work.sourceUrl, 'https://apcentral.collegeboard.org/media/pdf/ap-art-history-course-and-exam-description.pdf');
    for(const view of work.images) {
      const row = images.find(image=>image.work===work.id && image.file===view.src);
      assert.ok(work.sources.includes(row.pdfPage));
      assert.equal(row.sourceUrl, work.sourceUrl);
      const data = await readFile(new URL('../dist/' + view.src, import.meta.url));
      assert.equal(createHash('sha256').update(data).digest('hex'), row.sha256);
    }
  }
  assert.equal(works.find(w=>w.id===88).images.at(-1).quiz, false);
});

test('every Baroque category has complete answers and four unambiguous choices', () => {
  for(const work of works) {
    for(const field of [...studyFields('all', work), 'recommendation']) {
      const q = makeChoices(work, field, Math.random, key);
      assert.equal(new Set(q.options.map(shortDetail)).size, 4);
      const correct = q.options.filter(value=>choiceIsCorrect(work, field, value));
      assert.equal(correct.length, field==='location' && work.location && work.artistKnown ? 2 : 1);
      for(const value of q.options) {
        assert.equal(checkAnswer(work, field, shortDetail(value)).status==='correct', correct.includes(value));
      }
    }
    const parts = work.materialLabels;
    for(let i=0; i<parts.length; i++) {
      assert.notEqual(checkAnswer(work,'material',parts.filter((_,j)=>i!==j).join(' ')).status,'correct');
    }
  }
  assert.equal(checkAnswer(works[0], 'location', 'Unknown').status, 'partial');
});

test('both quiz modes cover all sixteen works and saved Baroque sessions retain Il Gesù', () => {
  for(const mode of ['type','choice']) {
    const study = makeStudyQuestions({ids, focus:'best_quiz', mode, collection:key});
    assert.deepEqual(study.map(q=>[q.id,q.field]), ids.flatMap(id=>['name','material','recommendation'].map(f=>[id,f])));
    const quiz = makeQuiz({ids,count:16,mode,alternateViews:true,factField:'recommendation',collection:key});
    for(const work of works) Object.assign(quiz.answers[work.id], {
      name:work.name, material:work.material, fact:RECOMMENDATIONS[work.id].answer
    });
    const saved = sanitizeStore({...defaultStore(), collection:key, quiz});
    assert.deepEqual(saved.quiz.questions.map(q=>q.id), quiz.questions.map(q=>q.id));
    assert.deepEqual(quizScore(finishQuiz(saved.quiz)), {correct:48,pending:0,total:48});
  }
});

test('the four margins are inclusive and use the source year on each period boundary', () => {
  const cases = [
    {year:-2700,lo:-3700,hi:-1700}, {year:250,lo:150,hi:350}, {year:499,lo:399,hi:599},
    {year:500,lo:450,hi:550}, {year:1656,lo:1606,hi:1706}, {year:1900,lo:1850,hi:1950},
    {year:1901,lo:1891,hi:1911}, {year:1937,lo:1927,hi:1947}
  ];
  const eraText = n=>Math.abs(n)+' '+(n<0?'BCE':'CE');
  for(const {year,lo,hi} of cases) {
    const work = {dateRanges:[[year,year]]};
    for(const n of [lo,year,hi]) assert.equal(checkDate(work, eraText(n)).status,'correct');
    for(const n of [lo-1,hi+1,-year,0]) assert.notEqual(checkDate(work, eraText(n)).status,'correct');
  }
  for(const input of ['AD 1706','1,706 C.E.','c. 1706','1650–1706 CE'])
    assert.equal(checkDate({dateRanges:[[1656,1656]]},input).status,'correct');
  for(const input of ['1707 CE','1650–1707 CE','0','1650 or 1900','not 1656','1656 BCE',''])
    assert.notEqual(checkDate({dateRanges:[[1656,1656]]},input).status,'correct');
});

test('phase windows, era boundaries, and date recommendations use the same grading in study and quizzes', () => {
  const work = works.find(w=>w.id===85);
  for(const field of ['date','recommendation']) {
    for(const year of [1547,1597,1600,1601,1651]) assert.equal(checkAnswer(work,field,year).status,'correct');
    for(const year of [1546,1652]) assert.equal(checkAnswer(work,field,year).status,'incorrect');
  }
  const quiz = makeQuiz({ids:[85], count:1, factField:'date', collection:key});
  Object.assign(quiz.answers[85],{fact:'1651 CE'});
  assert.equal(finishQuiz(quiz).grades[85].fact,true);
  assert.equal(choiceIsCorrect(work, 'recommendation','1651 CE'),true); // An older saved choice
  const separated = {dateRanges:[[1200,1210],[1400,1410]]};
  assert.equal(checkDate(separated,1260).status,'correct');
  assert.equal(checkDate(separated,1300).status,'incorrect');
  assert.equal(checkDate(separated,'1210–1400').status,'incorrect');
  const mixed = ALL_WORKS.find(w=>w.id===26);
  assert.deepEqual(signedDateIntervals(mixed),[[-600,150]]);
  assert.equal(checkDate(mixed,'1600 BCE–250 CE').status,'correct');
  assert.equal(checkDate(mixed,'251 CE').status,'incorrect');
  assert.equal(checkDate({dateRanges:[[1899,1902]]},'1950 CE').status,'correct');
  assert.equal(checkDate({dateRanges:[[1899,1902]]},'1951 CE').status,'incorrect');
});
