import React, { useState } from 'react';

// ICAN Academy Information
const ICAN_INFO = {
  name: 'ICAN Academy',
  fullName: 'I Can Language Inc.',
  slogan: 'Here In I Can, You Can, We Can!',
  location: '16F Strata 100 Building, Emerald Ave, Ortigas Center, Pasig City, Metro Manila, Philippines',
  kakao: 'icanacademy',
  phone: '070-7014-7139',
  phoneLocal: '0945-479-9556',
  email: 'icanacademy@naver.com',
  website: 'www.icanacademy.com'
};

// 조음력(Articulation) 5가지 평가 영역
const ARTICULATION_AREAS = [
  {
    id: 'narration',
    name: '서술',
    nameEn: 'Narration',
    icon: '📖',
    color: '#3B82F6',
    description: '이야기를 순서대로 전달하는 능력',
    criteria: [
      '사용하는 문장의 개수',
      '접속사 활용 (and, but, so, because, however, therefore 등)',
      '시간 순서와 논리적 흐름',
      '이야기 구조의 완성도'
    ],
    levels: {
      beginner: '3문장 이하, 기본 접속사(and, but) 사용',
      intermediate: '4-6문장, 다양한 접속사 활용',
      advanced: '7문장 이상, 복합 접속사와 전환어 능숙'
    }
  },
  {
    id: 'description',
    name: '묘사',
    nameEn: 'Description',
    icon: '🎨',
    color: '#10B981',
    description: '형용사와 부사로 상황을 생생하게 표현하는 능력',
    criteria: [
      '형용사/부사의 다양성',
      '감각적 표현 (시각, 청각, 촉각 등)',
      '학년 수준에 맞는 어휘 선택',
      '구체적이고 선명한 표현력'
    ],
    levels: {
      beginner: '기본 형용사(good, bad, big, small) 위주',
      intermediate: '다양한 형용사, 일부 부사 활용',
      advanced: '풍부한 감각 어휘, 비유적 표현 구사'
    }
  },
  {
    id: 'explanation',
    name: '설명',
    nameEn: 'Explanation',
    icon: '💡',
    color: '#F59E0B',
    description: '지식을 융합하여 체계적으로 전달하는 능력',
    criteria: [
      '단계별 설명의 명확성',
      '교과지식(Common Core Knowledge) 활용',
      '인과관계 표현',
      '예시와 비유 사용'
    ],
    levels: {
      beginner: '단순 나열, 기본 설명',
      intermediate: '단계별 설명, 일부 교과지식 연결',
      advanced: '체계적 설명, 다양한 지식 융합'
    }
  },
  {
    id: 'argumentation',
    name: '논증',
    nameEn: 'Argumentation',
    icon: '⚖️',
    color: '#8B5CF6',
    description: '주장을 논리적 근거로 뒷받침하는 능력',
    criteria: [
      '명확한 주장(Claim) 제시',
      '논리적 근거(Evidence) 제공',
      '반론 고려 및 대응',
      '결론의 논리적 일관성'
    ],
    levels: {
      beginner: '주장만 있고 근거 부족',
      intermediate: '주장과 1-2개 근거 제시',
      advanced: '체계적 논증 구조, 반론 대응 가능'
    }
  },
  {
    id: 'persuasion',
    name: '설득',
    nameEn: 'Persuasion',
    icon: '🎯',
    color: '#EC4899',
    description: '레토릭을 활용하여 상대를 움직이는 능력',
    criteria: [
      'Ethos (신뢰성) 구축',
      'Pathos (감정) 호소',
      'Logos (논리) 활용',
      '청중 분석과 맞춤 전략'
    ],
    levels: {
      beginner: '단순 의견 표현',
      intermediate: '기본적인 설득 전략 사용',
      advanced: '레토릭 3요소 통합, 효과적 설득'
    }
  }
];

// ICAN 4단계 교육 여정 (밸런싱 → 너리싱 → 펄리싱 → 우주교육)
const PHASES = [
  {
    id: 'balancing',
    title: '밸런싱',
    subtitle: 'Balancing - 약점 보완',
    duration: '4-8주',
    icon: '⚖️',
    color: '#3B82F6',
    description: '조음력 평가를 통해 5가지 영역(서술, 묘사, 설명, 논증, 설득)의 약점을 정확히 진단하고, 맞춤형 강화 수업으로 균형 잡힌 언어 능력의 기초를 다집니다.',
    philosophy: '약점을 파악하고 보완하여 단단한 기초를 세웁니다',
    targetLevel: '전체 (레벨테스트 후 맞춤 배정)',
    assessments: [
      'ICAN Interview (조음력 5영역 평가)',
      'Sight Words Fluency Test (저학년)',
      'Reading Level Assessment',
      'Writing Sample Analysis'
    ],
    curriculum: ['Book Club', 'Reading & Vocabulary', 'Comprehensive Writing', 'Creative Sparks', 'Speech Power'],
    tasks: [
      { id: 'b1', text: 'ICAN 조음력 인터뷰 평가 완료', category: '평가', required: true },
      { id: 'b2', text: '5영역 약점 분석 리포트 확인', category: '평가', required: true },
      { id: 'b3', text: 'Sight Words Fluency Test (해당시)', category: '평가' },
      { id: 'b4', text: '개인별 밸런싱 학습 계획 수립', category: '계획' },
      { id: 'b5', text: 'Caterpillar 어휘 노트북 시작', category: '어휘' },
      { id: 'b6', text: 'Book Club으로 스토리텔링 기초 훈련', category: '서술/묘사' },
      { id: 'b7', text: '형용사/부사 활용 묘사 연습', category: '서술/묘사' },
      { id: 'b8', text: '기본 접속사 활용 문장 연결 훈련', category: '서술' },
      { id: 'b9', text: '주간 데일리 리포트 확인', category: '관리' },
      { id: 'b10', text: '밸런싱 단계 중간 평가 완료', category: '평가' },
    ],
    tips: [
      '조음력 평가 결과를 꼼꼼히 확인하고 약점 영역을 파악하세요',
      'Sight Words가 단단하게 입에 붙어야 다음 단계가 수월합니다',
      '형용사/부사를 다양하게 사용하는 연습을 매일 하세요',
      '접속사를 늘려가며 문장을 길게 만드는 연습을 하세요'
    ],
    outcomes: [
      '5영역 균형 잡힌 기초 언어 능력',
      'Sight Words 완전 습득 (저학년)',
      '기본 스토리텔링 가능',
      '학년 수준 기본 어휘력 확보'
    ]
  },
  {
    id: 'nourishing',
    title: '너리싱',
    subtitle: 'Nourishing - 실력 성장',
    duration: '8-12주',
    icon: '🌱',
    color: '#10B981',
    description: '밸런싱으로 다진 기초 위에 교과지식(Common Core Knowledge)을 영어로 체화하고, 서술/묘사를 넘어 설명과 논증 능력을 키웁니다.',
    philosophy: '지식과 언어를 통합하여 사고의 깊이를 더합니다',
    targetLevel: 'G3-G6',
    assessments: [
      '설명력 평가 (레시피/프로세스 설명)',
      '논증력 기초 평가',
      'Common Core Knowledge 통합 평가'
    ],
    curriculum: ['Reading to Writing', 'Grammar to Writing', 'TED Class', 'News Clipping', 'EduSpace'],
    tasks: [
      { id: 'n1', text: '설명하기 평가 - 좋아하는 음식 레시피 설명', category: '설명' },
      { id: 'n2', text: 'Reading to Writing으로 교과지식 영어화', category: '지식통합' },
      { id: 'n3', text: 'Grammar to Writing - 4가지 글쓰기 타입 마스터', category: '글쓰기' },
      { id: 'n4', text: 'Visionary Journal 작성 시작', category: '글쓰기' },
      { id: 'n5', text: 'TED Class 참여 - 지식 프리젠테이션', category: '발표' },
      { id: 'n6', text: 'News Clipping으로 시사 이슈 토론 시작', category: '논증' },
      { id: 'n7', text: '사회적 이슈에 대한 의견 논리적 표현 연습', category: '논증' },
      { id: 'n8', text: 'EduSpace STEM 프로젝트 참여', category: 'STEM' },
      { id: 'n9', text: '복합 접속사(however, therefore, meanwhile) 활용', category: '서술' },
      { id: 'n10', text: '너리싱 단계 종합 평가', category: '평가' },
    ],
    tips: [
      '학교에서 배운 지식을 영어로 설명하는 연습을 하세요',
      '주장할 때는 반드시 "왜냐하면(because)"을 붙이세요',
      'TED 발표 준비로 지식을 체계화하는 습관을 들이세요',
      'News Clipping에서 다양한 관점을 접하고 자신의 입장을 정리하세요'
    ],
    outcomes: [
      '교과지식의 영어 체화',
      '체계적 설명 능력',
      '기초 논증 구조 습득',
      '프리젠테이션 기본기'
    ]
  },
  {
    id: 'polishing',
    title: '펄리싱',
    subtitle: 'Polishing - 세련된 완성',
    duration: '12주+',
    icon: '✨',
    color: '#8B5CF6',
    description: '논증과 설득의 고급 기술을 익히고, 문학과 철학의 레토릭을 스피치에 적용하여 세련되고 다면적인 표현력을 완성합니다.',
    philosophy: '레토릭과 비판적 사고로 언어를 예술로 승화시킵니다',
    targetLevel: 'G6-G9',
    assessments: [
      '논증력 심화 평가',
      '설득 스피치 평가 (Ethos, Pathos, Logos)',
      '미국 국제학교 동급생 대비 비교 평가'
    ],
    curriculum: ['Essay Clinic', 'SAT Book Bridge', 'TED Class 심화', 'Debate', 'Creative Writing 2'],
    tasks: [
      { id: 'p1', text: 'Essay Clinic - 다양한 에세이 유형 마스터', category: '글쓰기' },
      { id: 'p2', text: 'SAT Book Bridge - 고전문학으로 레토릭 학습', category: '문학' },
      { id: 'p3', text: '설득 스피치 연습 (Ethos, Pathos, Logos 활용)', category: '설득' },
      { id: 'p4', text: '토론 대회 참여 - 반론과 재반론 훈련', category: '논증' },
      { id: 'p5', text: 'Creative Writing 2 - Book Launch 프로젝트', category: '창작' },
      { id: 'p6', text: 'ICAN Herald 기고문 작성', category: '발표' },
      { id: 'p7', text: '학술적 토론에서 리더 역할 수행', category: '토론' },
      { id: 'p8', text: '동급생 대비 5축 평가 확인', category: '평가' },
      { id: 'p9', text: '비유와 은유를 활용한 고급 표현 훈련', category: '수사' },
      { id: 'p10', text: '펄리싱 단계 마스터 인증', category: '평가' },
    ],
    tips: [
      '고전 문학에서 위대한 연설가들의 레토릭을 배우세요',
      'Ethos(신뢰), Pathos(감정), Logos(논리)를 균형있게 사용하세요',
      '반대 의견을 먼저 인정한 후 자신의 주장을 펼치는 연습을 하세요',
      '글을 쓸 때 독자를 먼저 분석하는 습관을 들이세요'
    ],
    outcomes: [
      '세련된 논증과 설득 능력',
      '레토릭 기법 체화',
      '학술적 글쓰기 완성',
      '미국 동급생 수준의 언어 능력'
    ]
  },
  {
    id: 'space',
    title: '우주교육',
    subtitle: 'Space Education - 넘사벽',
    duration: '장기 목표',
    icon: '🚀',
    color: '#EC4899',
    description: '미지의 것을 탐구하고 개척하는 우주교육을 통해 다른 아이들과는 경쟁할 필요가 없는 "넘사벽"의 인재로 성장합니다. 조음력의 모든 영역이 세련되고 다면적으로 완성됩니다.',
    philosophy: '경쟁을 초월한, 세상에 단 하나뿐인 인재가 됩니다',
    targetLevel: 'G9+ / 글로벌 리더',
    assessments: [
      '종합 조음력 마스터 평가 (10점 척도)',
      '글로벌 프리젠테이션 평가',
      '솔루션 개발 능력 평가'
    ],
    curriculum: ['TOEFL', 'SAT', 'AP Classes', 'EduSpace 심화', 'Research Project', 'Global Leadership'],
    tasks: [
      { id: 's1', text: 'TOEFL/SAT 목표 점수 달성', category: '시험' },
      { id: 's2', text: 'AP Classes로 대학 수준 학문 선취득', category: '학술' },
      { id: 's3', text: '독자적 연구 프로젝트 수행', category: '연구' },
      { id: 's4', text: '글로벌 이슈에 대한 솔루션 제안 발표', category: '리더십' },
      { id: 's5', text: 'EduSpace 심화 - 우주 탐구 프로젝트 리더', category: 'STEM' },
      { id: 's6', text: '후배 멘토링 프로그램 참여', category: '리더십' },
      { id: 's7', text: '다국적 학생들과 협업 프로젝트', category: '글로벌' },
      { id: 's8', text: '자신만의 스키마(지식체계) 구축 완성', category: '통합' },
      { id: 's9', text: '삶의 문제에 지혜롭게 대처하는 솔루션 개발력', category: '역량' },
      { id: 's10', text: '"넘사벽" 인재 인증 - 조음력 마스터', category: '완성' },
    ],
    tips: [
      '이제 경쟁 상대는 없습니다. 어제의 나와 경쟁하세요',
      '배운 지식을 세상의 문제 해결에 적용하는 연습을 하세요',
      '다양한 분야를 융합하여 자신만의 인사이트를 만드세요',
      '후배들에게 가르치면서 자신의 지식을 더 깊이 이해하세요'
    ],
    outcomes: [
      '통합 지식체계(스키마) 완성',
      '문제 해결을 위한 솔루션 개발력',
      '인간과 세상에 대한 인사이트',
      '경쟁을 초월한 고유한 가치'
    ]
  }
];

// 조음력 자가 진단 질문
const SELF_ASSESSMENT_QUESTIONS = [
  {
    area: 'narration',
    question: '이야기를 할 때 몇 개의 문장을 사용하나요?',
    options: [
      { text: '1-2문장으로 간단히', score: 1 },
      { text: '3-4문장으로 설명', score: 2 },
      { text: '5문장 이상 자세히', score: 3 }
    ]
  },
  {
    area: 'narration',
    question: '문장을 연결할 때 어떤 단어를 주로 사용하나요?',
    options: [
      { text: 'and, but 정도만', score: 1 },
      { text: 'so, because도 사용', score: 2 },
      { text: 'however, therefore, meanwhile도 사용', score: 3 }
    ]
  },
  {
    area: 'description',
    question: '무언가를 설명할 때 형용사를 얼마나 다양하게 사용하나요?',
    options: [
      { text: 'good, bad, big, small 정도', score: 1 },
      { text: '10가지 이상의 형용사 사용', score: 2 },
      { text: '감각적이고 비유적인 표현도 사용', score: 3 }
    ]
  },
  {
    area: 'explanation',
    question: '좋아하는 음식을 어떻게 만드는지 설명할 수 있나요?',
    options: [
      { text: '재료 나열 정도만 가능', score: 1 },
      { text: '순서대로 단계별 설명 가능', score: 2 },
      { text: '왜 그렇게 하는지 이유까지 설명 가능', score: 3 }
    ]
  },
  {
    area: 'argumentation',
    question: '자신의 의견을 말할 때 근거를 제시하나요?',
    options: [
      { text: '의견만 말하는 편', score: 1 },
      { text: '1-2가지 이유를 덧붙임', score: 2 },
      { text: '여러 근거와 예시로 뒷받침', score: 3 }
    ]
  },
  {
    area: 'persuasion',
    question: '다른 사람을 설득할 때 어떤 방법을 사용하나요?',
    options: [
      { text: '그냥 내 생각을 말함', score: 1 },
      { text: '논리적 이유를 설명함', score: 2 },
      { text: '논리, 감정, 신뢰를 모두 활용', score: 3 }
    ]
  }
];

// 미국 국제학교 동급생 대비 평가 기준
const COMPARISON_CRITERIA = [
  { id: 'vocabulary', name: '어휘력', nameEn: 'Vocabulary', icon: '📚' },
  { id: 'expression', name: '표현의 다양성', nameEn: 'Diversity of Expression', icon: '🎨' },
  { id: 'culture', name: '문화적 이해도', nameEn: 'Cultural Understanding', icon: '🌍' },
  { id: 'syntax', name: '구문 능력', nameEn: 'Syntax', icon: '📝' },
  { id: 'academic', name: '학술적 토론 능력', nameEn: 'Academic Discussion', icon: '🎓' }
];

export default function BilingualJourneyApp() {
  const [currentView, setCurrentView] = useState('home');
  const [studentProfile, setStudentProfile] = useState(null);
  const [currentPhaseIndex, setCurrentPhaseIndex] = useState(0);
  const [completedTasks, setCompletedTasks] = useState({});
  const [selfAssessmentAnswers, setSelfAssessmentAnswers] = useState({});
  const [assessmentStep, setAssessmentStep] = useState(0);
  const [articulationScores, setArticulationScores] = useState(null);
  const [chatMessages, setChatMessages] = useState([]);
  const [chatInput, setChatInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedPhase, setSelectedPhase] = useState(null);

  // 조음력 점수 계산
  const calculateArticulationScores = () => {
    const scores = {};
    ARTICULATION_AREAS.forEach(area => {
      const areaQuestions = SELF_ASSESSMENT_QUESTIONS.filter(q => q.area === area.id);
      const totalScore = areaQuestions.reduce((sum, q) => {
        return sum + (selfAssessmentAnswers[`${area.id}-${SELF_ASSESSMENT_QUESTIONS.indexOf(q)}`] || 0);
      }, 0);
      const maxScore = areaQuestions.length * 3;
      scores[area.id] = Math.round((totalScore / maxScore) * 100);
    });
    return scores;
  };

  // 단계 결정
  const determinePhase = (scores) => {
    const avgScore = Object.values(scores).reduce((a, b) => a + b, 0) / Object.values(scores).length;
    if (avgScore < 40) return 0; // 밸런싱
    if (avgScore < 60) return 1; // 너리싱
    if (avgScore < 80) return 2; // 펄리싱
    return 3; // 우주교육
  };

  const handleAssessmentComplete = () => {
    const scores = calculateArticulationScores();
    setArticulationScores(scores);
    const phaseIndex = determinePhase(scores);
    setCurrentPhaseIndex(phaseIndex);
    setStudentProfile({ scores, phaseIndex });
    setCurrentView('results');
  };

  const toggleTask = (phaseId, taskId) => {
    setCompletedTasks(prev => ({
      ...prev,
      [`${phaseId}-${taskId}`]: !prev[`${phaseId}-${taskId}`]
    }));
  };

  const getPhaseProgress = (phase) => {
    const completed = phase.tasks.filter(
      task => completedTasks[`${phase.id}-${task.id}`]
    ).length;
    return Math.round((completed / phase.tasks.length) * 100);
  };

  // AI Consultation
  const handleAIConsultation = async (question) => {
    const userMessage = question || chatInput;
    if (!userMessage.trim()) return;

    setChatMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setChatInput('');
    setIsLoading(true);

    const currentPhase = PHASES[currentPhaseIndex];
    const systemPrompt = `당신은 ICAN Academy의 조음력(Articulation) 전문 교육 상담사입니다.

조음력이란: 말이나 글로 자신을 명확하고 효과적으로 표현하는 능력입니다. 
생각과 아이디어를 일관되고 이해하기 쉬우며 설득력 있게 전달하는 능력을 의미합니다.

ICAN의 조음력 5가지 평가 영역:
1. 서술(Narration) - 이야기를 순서대로 전달, 문장 수와 접속사 활용 평가
2. 묘사(Description) - 형용사/부사로 생생하게 표현, 감각적 어휘 평가
3. 설명(Explanation) - 지식을 융합하여 체계적 전달, 교과지식 활용 평가
4. 논증(Argumentation) - 주장을 논리적 근거로 뒷받침, 논리 구조 평가
5. 설득(Persuasion) - 레토릭(Ethos, Pathos, Logos)으로 상대를 움직임

ICAN 4단계 교육 여정:
1. 밸런싱(Balancing) - 약점 파악 및 보완, 균형 잡힌 기초
2. 너리싱(Nourishing) - 교과지식 영어화, 설명과 논증 능력 성장
3. 펄리싱(Polishing) - 레토릭과 비판적 사고, 세련된 완성
4. 우주교육(Space Education) - 넘사벽의 인재, 솔루션 개발력

현재 학생: "${currentPhase.title}" 단계
${articulationScores ? `조음력 점수: 서술 ${articulationScores.narration}%, 묘사 ${articulationScores.description}%, 설명 ${articulationScores.explanation}%, 논증 ${articulationScores.argumentation}%, 설득 ${articulationScores.persuasion}%` : ''}

교육 목표: 통합 지식체계(스키마)를 통해 인간과 세상에 대한 인사이트를 갖게 하고, 삶의 문제에 지혜롭게 대처할 수 있는 솔루션 개발 능력을 기르는 것

상담 원칙:
1. 조음력 5영역 관점에서 맞춤 조언
2. 현재 단계에서 집중해야 할 구체적 활동 안내
3. 약점 보완을 위한 실천 방법 제시
4. 격려와 동기부여를 함께 제공
5. 답변은 3-4문단 이내로 간결하게`;

    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          system: systemPrompt,
          messages: [
            ...chatMessages.map(m => ({ role: m.role, content: m.content })),
            { role: 'user', content: userMessage }
          ]
        })
      });

      const data = await response.json();
      const assistantMessage = data.content?.[0]?.text || '죄송합니다. 응답을 생성하는 데 문제가 발생했습니다.';
      
      setChatMessages(prev => [...prev, { role: 'assistant', content: assistantMessage }]);
    } catch (error) {
      setChatMessages(prev => [...prev, { 
        role: 'assistant', 
        content: '네트워크 오류가 발생했습니다. 잠시 후 다시 시도해주세요.' 
      }]);
    }
    
    setIsLoading(false);
  };

  // Home View
  const HomeView = () => (
    <div className="home-container">
      <div className="hero-section">
        <div className="hero-logo">ICAN</div>
        <h1>이중언어 전환 여정</h1>
        <p className="hero-subtitle">Bilingual Transition Journey</p>
        <p className="hero-slogan">{ICAN_INFO.slogan}</p>
      </div>

      {/* 조음력 소개 배너 */}
      <div className="articulation-banner" onClick={() => setCurrentView('assessment')}>
        <div className="banner-header">
          <span className="banner-badge">ICAN 조음력 평가</span>
          <h3>🎯 나의 조음력(Articulation) 진단하기</h3>
        </div>
        <p className="banner-desc">
          조음력이란 생각을 명확하고 설득력 있게 전달하는 능력입니다.<br/>
          5가지 영역을 진단하고 맞춤 학습 계획을 세워보세요.
        </p>
        <div className="articulation-areas-preview">
          {ARTICULATION_AREAS.map(area => (
            <div key={area.id} className="area-chip" style={{ borderColor: area.color }}>
              <span>{area.icon}</span>
              <span>{area.name}</span>
            </div>
          ))}
        </div>
        <div className="banner-cta">진단 시작 →</div>
      </div>

      {/* 4단계 여정 프리뷰 */}
      <div className="journey-preview">
        <h2>🚀 ICAN 4단계 성장 여정</h2>
        <div className="journey-steps">
          {PHASES.map((phase, index) => (
            <div key={phase.id} className="journey-step" style={{ '--step-color': phase.color }}>
              <div className="step-number">{index + 1}</div>
              <div className="step-icon">{phase.icon}</div>
              <div className="step-info">
                <h4>{phase.title}</h4>
                <p>{phase.philosophy}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="feature-cards">
        <div className="feature-card" onClick={() => setCurrentView('assessment')}>
          <div className="feature-icon">📋</div>
          <h3>조음력 진단</h3>
          <p>5영역 자가 평가</p>
        </div>
        
        <div className="feature-card" onClick={() => setCurrentView('articulation')}>
          <div className="feature-icon">🎯</div>
          <h3>조음력이란?</h3>
          <p>5가지 영역 알아보기</p>
        </div>
        
        <div className="feature-card" onClick={() => setCurrentView('phases')}>
          <div className="feature-icon">🗺️</div>
          <h3>성장 로드맵</h3>
          <p>밸런싱→너리싱→펄리싱→우주</p>
        </div>

        <div className="feature-card" onClick={() => {
          setStudentProfile({});
          setCurrentView('consultation');
        }}>
          <div className="feature-icon">💬</div>
          <h3>AI 상담</h3>
          <p>조음력 전문 상담</p>
        </div>
      </div>

      {/* 교육 철학 */}
      <div className="philosophy-section">
        <h2>💡 ICAN 교육의 목표</h2>
        <div className="philosophy-content">
          <p>
            <strong>조음력(Articulation)</strong>을 세련되고 다면적으로 발전시켜,
            통합 지식체계(스키마)를 통해 <strong>인간과 세상에 대한 인사이트</strong>를 갖게 하고,
            삶에서 일어나는 문제에 <strong>지혜롭게 대처할 수 있는 솔루션 개발 능력</strong>을 기릅니다.
          </p>
          <p className="philosophy-goal">
            🌟 최종 목표: 다른 아이들과 경쟁할 필요 없는 <strong>"넘사벽"</strong>의 인재
          </p>
        </div>
      </div>

      <div className="contact-section">
        <h2>📞 상담 문의</h2>
        <div className="contact-info">
          <p><strong>카카오톡:</strong> {ICAN_INFO.kakao}</p>
          <p><strong>전화:</strong> {ICAN_INFO.phone}</p>
          <p><strong>위치:</strong> 마닐라 오티가스 센터</p>
        </div>
      </div>
    </div>
  );

  // Articulation Info View
  const ArticulationView = () => (
    <div className="articulation-container">
      <header className="page-header">
        <button className="back-button" onClick={() => setCurrentView('home')}>← 홈으로</button>
        <h1>조음력(Articulation)이란?</h1>
      </header>

      <div className="articulation-intro">
        <p>
          <strong>조음력</strong>은 말이나 글로 자신을 <strong>명확하고 효과적으로 표현하는 능력</strong>입니다.
          단순히 단어를 발음하는 것을 넘어, 생각과 아이디어를 <strong>일관되고 이해하기 쉬우며 설득력 있게</strong> 전달하는 능력을 의미합니다.
        </p>
        <p className="highlight">
          ICAN의 인터뷰는 이 조음력을 5가지 영역에서 테스트하여 학업적 잠재력을 파악합니다.
        </p>
      </div>

      <div className="areas-grid">
        {ARTICULATION_AREAS.map(area => (
          <div key={area.id} className="area-card" style={{ '--area-color': area.color }}>
            <div className="area-header">
              <span className="area-icon">{area.icon}</span>
              <div>
                <h3>{area.name}</h3>
                <span className="area-name-en">{area.nameEn}</span>
              </div>
            </div>
            <p className="area-description">{area.description}</p>
            
            <div className="area-criteria">
              <h4>평가 기준</h4>
              <ul>
                {area.criteria.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            </div>

            <div className="area-levels">
              <h4>수준별 특징</h4>
              <div className="level-item beginner">
                <span className="level-label">초급</span>
                <span>{area.levels.beginner}</span>
              </div>
              <div className="level-item intermediate">
                <span className="level-label">중급</span>
                <span>{area.levels.intermediate}</span>
              </div>
              <div className="level-item advanced">
                <span className="level-label">고급</span>
                <span>{area.levels.advanced}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="start-assessment-cta">
        <p>나의 조음력 수준이 궁금하다면?</p>
        <button onClick={() => setCurrentView('assessment')}>
          🎯 조음력 자가 진단 시작하기
        </button>
      </div>
    </div>
  );

  // Assessment View
  const AssessmentView = () => {
    const currentQuestion = SELF_ASSESSMENT_QUESTIONS[assessmentStep];
    const currentArea = ARTICULATION_AREAS.find(a => a.id === currentQuestion?.area);
    
    return (
      <div className="assessment-container">
        <button className="back-button" onClick={() => {
          if (assessmentStep > 0) setAssessmentStep(assessmentStep - 1);
          else setCurrentView('home');
        }}>← 이전</button>

        <div className="assessment-header">
          <h2>조음력 자가 진단</h2>
          <p>솔직하게 답변해주세요. 정확한 진단이 맞춤 학습의 시작입니다.</p>
        </div>

        <div className="assessment-progress">
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${((assessmentStep + 1) / SELF_ASSESSMENT_QUESTIONS.length) * 100}%` }} />
          </div>
          <span>{assessmentStep + 1} / {SELF_ASSESSMENT_QUESTIONS.length}</span>
        </div>

        {currentArea && (
          <div className="current-area-badge" style={{ backgroundColor: currentArea.color }}>
            {currentArea.icon} {currentArea.name} 영역
          </div>
        )}

        <div className="question-card">
          <h3>{currentQuestion?.question}</h3>
          <div className="options-list">
            {currentQuestion?.options.map((option, index) => (
              <button
                key={index}
                className={`option-button ${selfAssessmentAnswers[`${currentQuestion.area}-${assessmentStep}`] === option.score ? 'selected' : ''}`}
                onClick={() => setSelfAssessmentAnswers(prev => ({
                  ...prev,
                  [`${currentQuestion.area}-${assessmentStep}`]: option.score
                }))}
              >
                {option.text}
              </button>
            ))}
          </div>
        </div>

        {selfAssessmentAnswers[`${currentQuestion?.area}-${assessmentStep}`] && (
          <button 
            className="next-button"
            onClick={() => {
              if (assessmentStep < SELF_ASSESSMENT_QUESTIONS.length - 1) {
                setAssessmentStep(assessmentStep + 1);
              } else {
                handleAssessmentComplete();
              }
            }}
          >
            {assessmentStep < SELF_ASSESSMENT_QUESTIONS.length - 1 ? '다음 질문' : '결과 확인하기'}
          </button>
        )}
      </div>
    );
  };

  // Results View
  const ResultsView = () => {
    const currentPhase = PHASES[currentPhaseIndex];
    const weakAreas = articulationScores ? 
      Object.entries(articulationScores)
        .filter(([, score]) => score < 50)
        .map(([id]) => ARTICULATION_AREAS.find(a => a.id === id)) : [];

    return (
      <div className="results-container">
        <header className="page-header">
          <h1>조음력 진단 결과</h1>
        </header>

        {/* 조음력 레이더 차트 스타일 */}
        <div className="scores-section">
          <h2>📊 나의 조음력 프로필</h2>
          <div className="scores-grid">
            {ARTICULATION_AREAS.map(area => {
              const score = articulationScores?.[area.id] || 0;
              return (
                <div key={area.id} className="score-item" style={{ '--area-color': area.color }}>
                  <div className="score-header">
                    <span className="score-icon">{area.icon}</span>
                    <span className="score-name">{area.name}</span>
                  </div>
                  <div className="score-bar-container">
                    <div className="score-bar" style={{ width: `${score}%`, backgroundColor: area.color }} />
                  </div>
                  <span className="score-value">{score}%</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* 약점 영역 */}
        {weakAreas.length > 0 && (
          <div className="weak-areas-section">
            <h2>⚡ 집중 보완이 필요한 영역</h2>
            <div className="weak-areas-list">
              {weakAreas.map(area => (
                <div key={area.id} className="weak-area-card">
                  <span className="weak-icon">{area.icon}</span>
                  <div>
                    <h4>{area.name}</h4>
                    <p>{area.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 추천 단계 */}
        <div className="recommended-phase">
          <h2>🎯 추천 학습 단계</h2>
          <div className="phase-recommendation" style={{ borderColor: currentPhase.color }}>
            <div className="phase-rec-header">
              <span className="phase-rec-icon">{currentPhase.icon}</span>
              <div>
                <h3>{currentPhase.title}</h3>
                <p>{currentPhase.subtitle}</p>
              </div>
            </div>
            <p className="phase-philosophy">"{currentPhase.philosophy}"</p>
            <p className="phase-rec-desc">{currentPhase.description}</p>
          </div>
        </div>

        <div className="results-actions">
          <button className="primary-button" onClick={() => setCurrentView('dashboard')}>
            {currentPhase.title} 단계 시작하기 →
          </button>
          <button className="secondary-button" onClick={() => setCurrentView('phases')}>
            전체 로드맵 보기
          </button>
        </div>
      </div>
    );
  };

  // Dashboard View
  const DashboardView = () => {
    const currentPhase = PHASES[currentPhaseIndex];
    const progress = getPhaseProgress(currentPhase);

    return (
      <div className="dashboard-container">
        <header className="dashboard-header">
          <button className="back-button" onClick={() => setCurrentView('home')}>← 홈으로</button>
          <h1>나의 학습 대시보드</h1>
        </header>

        {/* 조음력 미니 프로필 */}
        {articulationScores && (
          <div className="mini-articulation">
            <h3>나의 조음력</h3>
            <div className="mini-scores">
              {ARTICULATION_AREAS.map(area => (
                <div key={area.id} className="mini-score" style={{ '--color': area.color }}>
                  <span>{area.icon}</span>
                  <span>{articulationScores[area.id]}%</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="current-phase-card" style={{ borderColor: currentPhase.color }}>
          <div className="phase-header">
            <span className="phase-icon">{currentPhase.icon}</span>
            <div>
              <h2>{currentPhase.title}</h2>
              <p className="phase-subtitle">{currentPhase.subtitle}</p>
            </div>
            <span className="phase-duration-badge">{currentPhase.duration}</span>
          </div>
          
          <p className="phase-philosophy-text">"{currentPhase.philosophy}"</p>
          <p className="phase-description">{currentPhase.description}</p>
          
          <div className="progress-section">
            <div className="progress-header">
              <span>진행률</span>
              <span className="progress-percent">{progress}%</span>
            </div>
            <div className="progress-bar large">
              <div className="progress-fill" style={{ width: `${progress}%`, backgroundColor: currentPhase.color }} />
            </div>
          </div>
        </div>

        {/* 이 단계의 평가 */}
        <div className="assessments-section">
          <h3>📋 이 단계의 평가</h3>
          <ul className="assessment-list">
            {currentPhase.assessments.map((assessment, i) => (
              <li key={i}>{assessment}</li>
            ))}
          </ul>
        </div>

        {/* 기대 성과 */}
        <div className="outcomes-section">
          <h3>🎯 기대 성과</h3>
          <div className="outcomes-grid">
            {currentPhase.outcomes.map((outcome, i) => (
              <div key={i} className="outcome-item">✓ {outcome}</div>
            ))}
          </div>
        </div>

        <div className="tasks-section">
          <h3>📝 학습 체크리스트</h3>
          <div className="tasks-list">
            {currentPhase.tasks.map(task => (
              <div 
                key={task.id}
                className={`task-item ${completedTasks[`${currentPhase.id}-${task.id}`] ? 'completed' : ''} ${task.required ? 'required' : ''}`}
                onClick={() => toggleTask(currentPhase.id, task.id)}
              >
                <div className="task-checkbox">
                  {completedTasks[`${currentPhase.id}-${task.id}`] ? '✓' : ''}
                </div>
                <div className="task-content">
                  <span className="task-text">{task.text}</span>
                  <span className="task-category">{task.category}</span>
                </div>
                {task.required && <span className="required-badge">필수</span>}
              </div>
            ))}
          </div>
        </div>

        <div className="tips-section">
          <h3>💡 {currentPhase.title} 단계 팁</h3>
          <ul className="tips-list">
            {currentPhase.tips.map((tip, index) => (
              <li key={index}>{tip}</li>
            ))}
          </ul>
        </div>

        <div className="action-buttons">
          <button className="consult-button" onClick={() => setCurrentView('consultation')}>
            💬 AI 상담받기
          </button>
          <button className="phases-button" onClick={() => setCurrentView('phases')}>
            🗺️ 전체 로드맵
          </button>
        </div>

        {currentPhaseIndex < PHASES.length - 1 && progress >= 80 && (
          <div className="next-phase-prompt">
            <p>🎉 {currentPhase.title} 단계를 거의 완료했습니다!</p>
            <button onClick={() => setCurrentPhaseIndex(currentPhaseIndex + 1)}>
              {PHASES[currentPhaseIndex + 1].title} 단계로 이동 →
            </button>
          </div>
        )}
      </div>
    );
  };

  // Phases View
  const PhasesView = () => (
    <div className="phases-container">
      <header className="page-header">
        <button className="back-button" onClick={() => 
          studentProfile ? setCurrentView('dashboard') : setCurrentView('home')
        }>← 돌아가기</button>
        <h1>이중언어 성장 로드맵</h1>
      </header>

      <div className="roadmap-intro">
        <p>약점을 보완하고(밸런싱), 실력을 키우고(너리싱), 세련되게 다듬어(펄리싱),<br/>
        마침내 <strong>경쟁을 초월한 "넘사벽"</strong>의 인재가 됩니다.</p>
      </div>

      <div className="phases-list">
        {PHASES.map((phase, index) => {
          const progress = getPhaseProgress(phase);
          const isCurrent = index === currentPhaseIndex;
          const isCompleted = index < currentPhaseIndex;
          
          return (
            <div 
              key={phase.id}
              className={`phase-card ${isCurrent ? 'current' : ''} ${isCompleted ? 'completed' : ''}`}
              style={{ '--phase-color': phase.color }}
              onClick={() => setSelectedPhase(selectedPhase === phase.id ? null : phase.id)}
            >
              <div className="phase-card-header">
                <div className="phase-step-number">{index + 1}</div>
                <div className="phase-icon-wrapper"><span>{phase.icon}</span></div>
                <div className="phase-info">
                  <h3>{phase.title}</h3>
                  <p>{phase.subtitle}</p>
                </div>
                <div className="phase-meta">
                  <span className="duration">{phase.duration}</span>
                  {studentProfile && <span className="mini-progress">{progress}%</span>}
                </div>
              </div>

              <p className="phase-philosophy-preview">"{phase.philosophy}"</p>

              {selectedPhase === phase.id && (
                <div className="phase-details">
                  <p className="phase-desc">{phase.description}</p>
                  
                  <div className="phase-curriculum-section">
                    <h4>📚 주요 커리큘럼</h4>
                    <div className="curriculum-chips">
                      {phase.curriculum.map((c, i) => (
                        <span key={i} className="curriculum-chip">{c}</span>
                      ))}
                    </div>
                  </div>

                  <div className="phase-outcomes-section">
                    <h4>🎯 기대 성과</h4>
                    <ul>
                      {phase.outcomes.map((outcome, i) => (
                        <li key={i}>{outcome}</li>
                      ))}
                    </ul>
                  </div>

                  {studentProfile && isCurrent && (
                    <button className="go-to-phase" onClick={(e) => { e.stopPropagation(); setCurrentView('dashboard'); }}>
                      이 단계 관리하기 →
                    </button>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  // Consultation View
  const ConsultationView = () => (
    <div className="consultation-container">
      <header className="consultation-header">
        <button className="back-button" onClick={() => 
          studentProfile ? setCurrentView('dashboard') : setCurrentView('home')
        }>← 돌아가기</button>
        <h1>조음력 AI 상담</h1>
      </header>

      {chatMessages.length === 0 && (
        <div className="consultation-intro">
          <div className="intro-icon">🎯</div>
          <h2>조음력 전문 상담</h2>
          <p>서술, 묘사, 설명, 논증, 설득 - 5가지 영역에 대해 물어보세요</p>
          
          <div className="common-questions">
            <h3>자주 묻는 질문</h3>
            <div className="questions-grid">
              {[
                '서술 능력을 키우려면 어떻게 해야 하나요?',
                '형용사와 부사를 다양하게 쓰는 법',
                '논리적으로 주장하는 방법',
                '설득력 있게 말하는 비결',
                '밸런싱 단계에서 집중해야 할 것',
                '우주교육까지 얼마나 걸리나요?'
              ].map((q, index) => (
                <button key={index} className="question-chip" onClick={() => handleAIConsultation(q)}>
                  {q}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="chat-container">
        <div className="chat-messages">
          {chatMessages.map((message, index) => (
            <div key={index} className={`message ${message.role}`}>
              <div className="message-avatar">{message.role === 'user' ? '👤' : '🎯'}</div>
              <div className="message-content">{message.content}</div>
            </div>
          ))}
          {isLoading && (
            <div className="message assistant loading">
              <div className="message-avatar">🎯</div>
              <div className="message-content">
                <div className="typing-indicator"><span></span><span></span><span></span></div>
              </div>
            </div>
          )}
        </div>

        <div className="chat-input-container">
          <input
            type="text"
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAIConsultation()}
            placeholder="조음력에 대해 질문하세요..."
            disabled={isLoading}
          />
          <button onClick={() => handleAIConsultation()} disabled={isLoading || !chatInput.trim()}>전송</button>
        </div>
      </div>

      {chatMessages.length > 0 && (
        <button className="new-chat-button" onClick={() => setChatMessages([])}>새 대화 시작</button>
      )}
    </div>
  );

  return (
    <div className="app-container">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@300;400;500;600;700&family=Outfit:wght@400;500;600;700&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .app-container {
          font-family: 'Noto Sans KR', sans-serif;
          min-height: 100vh;
          background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
          color: #f1f5f9;
        }

        /* Common */
        .home-container, .articulation-container, .assessment-container, 
        .results-container, .dashboard-container, .phases-container, .consultation-container {
          padding: 1.5rem;
          max-width: 900px;
          margin: 0 auto;
          min-height: 100vh;
        }

        .page-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .page-header h1 { font-size: 1.4rem; }

        .back-button {
          background: none;
          border: none;
          color: #94a3b8;
          font-size: 1rem;
          cursor: pointer;
          font-family: inherit;
        }

        .back-button:hover { color: #f1f5f9; }

        /* Hero */
        .hero-section {
          text-align: center;
          padding: 2.5rem 1rem;
          margin-bottom: 1.5rem;
        }

        .hero-logo {
          display: inline-block;
          background: linear-gradient(135deg, #3b82f6, #8b5cf6);
          padding: 0.6rem 1.5rem;
          border-radius: 12px;
          font-weight: 800;
          font-size: 1.5rem;
          letter-spacing: 2px;
          margin-bottom: 1rem;
        }

        .hero-section h1 {
          font-size: 2rem;
          background: linear-gradient(135deg, #60a5fa, #a78bfa, #f472b6);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin-bottom: 0.5rem;
        }

        .hero-subtitle { color: #94a3b8; margin-bottom: 0.25rem; }
        .hero-slogan { color: #60a5fa; font-weight: 500; }

        /* Articulation Banner */
        .articulation-banner {
          background: linear-gradient(135deg, rgba(59,130,246,0.15), rgba(139,92,246,0.15));
          border: 1px solid rgba(139,92,246,0.3);
          border-radius: 20px;
          padding: 1.5rem;
          margin-bottom: 1.5rem;
          cursor: pointer;
          transition: all 0.3s;
        }

        .articulation-banner:hover {
          border-color: rgba(139,92,246,0.6);
          transform: translateY(-2px);
        }

        .banner-header { margin-bottom: 0.75rem; }
        .banner-badge {
          display: inline-block;
          background: rgba(139,92,246,0.3);
          padding: 0.3rem 0.75rem;
          border-radius: 12px;
          font-size: 0.75rem;
          margin-bottom: 0.5rem;
        }

        .banner-header h3 { font-size: 1.2rem; }
        .banner-desc { color: #cbd5e1; font-size: 0.9rem; line-height: 1.6; margin-bottom: 1rem; }

        .articulation-areas-preview {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-bottom: 1rem;
        }

        .area-chip {
          display: flex;
          align-items: center;
          gap: 0.3rem;
          background: rgba(255,255,255,0.05);
          border: 1px solid;
          padding: 0.4rem 0.75rem;
          border-radius: 20px;
          font-size: 0.8rem;
        }

        .banner-cta {
          display: inline-block;
          background: linear-gradient(135deg, #8b5cf6, #a78bfa);
          padding: 0.6rem 1.25rem;
          border-radius: 10px;
          font-weight: 600;
          font-size: 0.9rem;
        }

        /* Journey Preview */
        .journey-preview {
          background: rgba(255,255,255,0.03);
          border-radius: 16px;
          padding: 1.5rem;
          margin-bottom: 1.5rem;
        }

        .journey-preview h2 { font-size: 1.1rem; margin-bottom: 1rem; text-align: center; }

        .journey-steps { display: flex; flex-direction: column; gap: 0.75rem; }

        .journey-step {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 0.75rem;
          background: rgba(255,255,255,0.03);
          border-radius: 12px;
          border-left: 3px solid var(--step-color);
        }

        .step-number {
          width: 24px;
          height: 24px;
          background: var(--step-color);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.75rem;
          font-weight: 700;
        }

        .step-icon { font-size: 1.25rem; }

        .step-info h4 { font-size: 0.95rem; margin-bottom: 0.1rem; }
        .step-info p { font-size: 0.75rem; color: #94a3b8; }

        /* Feature Cards */
        .feature-cards {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 0.75rem;
          margin-bottom: 1.5rem;
        }

        .feature-card {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 14px;
          padding: 1.25rem;
          text-align: center;
          cursor: pointer;
          transition: all 0.2s;
        }

        .feature-card:hover {
          background: rgba(255,255,255,0.06);
          border-color: rgba(59,130,246,0.3);
        }

        .feature-icon { font-size: 1.75rem; margin-bottom: 0.5rem; }
        .feature-card h3 { font-size: 0.95rem; margin-bottom: 0.25rem; }
        .feature-card p { font-size: 0.75rem; color: #94a3b8; }

        /* Philosophy */
        .philosophy-section {
          background: linear-gradient(135deg, rgba(236,72,153,0.1), rgba(139,92,246,0.1));
          border-radius: 16px;
          padding: 1.5rem;
          margin-bottom: 1.5rem;
        }

        .philosophy-section h2 { font-size: 1.1rem; margin-bottom: 1rem; text-align: center; }

        .philosophy-content p {
          font-size: 0.9rem;
          color: #cbd5e1;
          line-height: 1.7;
          margin-bottom: 0.75rem;
        }

        .philosophy-goal {
          background: rgba(236,72,153,0.2);
          padding: 0.75rem;
          border-radius: 10px;
          text-align: center;
          font-size: 0.95rem !important;
          color: #f9a8d4 !important;
        }

        /* Contact */
        .contact-section {
          background: rgba(255,255,255,0.03);
          border-radius: 14px;
          padding: 1.25rem;
          text-align: center;
        }

        .contact-section h2 { font-size: 1rem; margin-bottom: 0.75rem; }
        .contact-info p { font-size: 0.85rem; color: #94a3b8; margin-bottom: 0.3rem; }
        .contact-info strong { color: #60a5fa; }

        /* Articulation View */
        .articulation-intro {
          background: rgba(255,255,255,0.03);
          border-radius: 16px;
          padding: 1.5rem;
          margin-bottom: 1.5rem;
        }

        .articulation-intro p {
          font-size: 0.95rem;
          line-height: 1.7;
          color: #cbd5e1;
          margin-bottom: 0.75rem;
        }

        .articulation-intro .highlight {
          background: rgba(59,130,246,0.15);
          padding: 0.75rem;
          border-radius: 10px;
          border-left: 3px solid #3b82f6;
        }

        .areas-grid {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .area-card {
          background: rgba(255,255,255,0.03);
          border-radius: 16px;
          padding: 1.25rem;
          border: 1px solid rgba(255,255,255,0.08);
        }

        .area-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 0.75rem;
        }

        .area-icon {
          font-size: 1.75rem;
          width: 48px;
          height: 48px;
          background: rgba(255,255,255,0.05);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .area-header h3 { font-size: 1.1rem; }
        .area-name-en { font-size: 0.8rem; color: #94a3b8; }
        .area-description { font-size: 0.9rem; color: #cbd5e1; margin-bottom: 1rem; }

        .area-criteria h4, .area-levels h4 {
          font-size: 0.85rem;
          color: #94a3b8;
          margin-bottom: 0.5rem;
        }

        .area-criteria ul {
          list-style: none;
          font-size: 0.85rem;
          color: #e2e8f0;
        }

        .area-criteria li {
          padding: 0.3rem 0;
          padding-left: 1rem;
          position: relative;
        }

        .area-criteria li::before {
          content: '•';
          position: absolute;
          left: 0;
          color: var(--area-color);
        }

        .area-levels { margin-top: 1rem; }

        .level-item {
          display: flex;
          gap: 0.75rem;
          padding: 0.5rem;
          background: rgba(255,255,255,0.03);
          border-radius: 8px;
          margin-bottom: 0.5rem;
          font-size: 0.8rem;
        }

        .level-label {
          background: rgba(255,255,255,0.1);
          padding: 0.2rem 0.5rem;
          border-radius: 4px;
          font-weight: 500;
          flex-shrink: 0;
        }

        .start-assessment-cta {
          background: linear-gradient(135deg, #3b82f6, #8b5cf6);
          border-radius: 16px;
          padding: 1.5rem;
          text-align: center;
        }

        .start-assessment-cta p { margin-bottom: 0.75rem; }

        .start-assessment-cta button {
          background: white;
          color: #3b82f6;
          border: none;
          padding: 0.75rem 1.5rem;
          border-radius: 10px;
          font-weight: 600;
          font-size: 1rem;
          cursor: pointer;
          font-family: inherit;
        }

        /* Assessment */
        .assessment-header {
          text-align: center;
          margin-bottom: 1.5rem;
        }

        .assessment-header h2 { font-size: 1.4rem; margin-bottom: 0.5rem; }
        .assessment-header p { color: #94a3b8; font-size: 0.9rem; }

        .assessment-progress {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .progress-bar {
          flex: 1;
          height: 8px;
          background: rgba(255,255,255,0.1);
          border-radius: 4px;
          overflow: hidden;
        }

        .progress-bar.large { height: 12px; }

        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #3b82f6, #8b5cf6);
          border-radius: 4px;
          transition: width 0.3s;
        }

        .current-area-badge {
          display: inline-block;
          padding: 0.5rem 1rem;
          border-radius: 20px;
          font-size: 0.85rem;
          font-weight: 500;
          margin-bottom: 1rem;
        }

        .question-card {
          background: rgba(255,255,255,0.03);
          border-radius: 16px;
          padding: 1.5rem;
          margin-bottom: 1.5rem;
        }

        .question-card h3 {
          font-size: 1.1rem;
          margin-bottom: 1.25rem;
          line-height: 1.5;
        }

        .options-list { display: flex; flex-direction: column; gap: 0.75rem; }

        .option-button {
          background: rgba(255,255,255,0.03);
          border: 2px solid rgba(255,255,255,0.1);
          border-radius: 12px;
          padding: 1rem;
          color: #f1f5f9;
          font-size: 0.95rem;
          text-align: left;
          cursor: pointer;
          transition: all 0.2s;
          font-family: inherit;
        }

        .option-button:hover {
          background: rgba(255,255,255,0.06);
          border-color: rgba(139,92,246,0.3);
        }

        .option-button.selected {
          background: rgba(139,92,246,0.15);
          border-color: #8b5cf6;
        }

        .next-button, .primary-button {
          width: 100%;
          background: linear-gradient(135deg, #3b82f6, #8b5cf6);
          border: none;
          border-radius: 12px;
          padding: 1rem;
          color: white;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          font-family: inherit;
          transition: transform 0.2s;
        }

        .next-button:hover, .primary-button:hover { transform: translateY(-2px); }

        .secondary-button {
          width: 100%;
          background: transparent;
          border: 2px solid rgba(255,255,255,0.2);
          border-radius: 12px;
          padding: 1rem;
          color: #f1f5f9;
          font-size: 1rem;
          cursor: pointer;
          font-family: inherit;
          margin-top: 0.75rem;
        }

        /* Results */
        .scores-section {
          background: rgba(255,255,255,0.03);
          border-radius: 16px;
          padding: 1.5rem;
          margin-bottom: 1.5rem;
        }

        .scores-section h2 { font-size: 1.1rem; margin-bottom: 1rem; }

        .scores-grid { display: flex; flex-direction: column; gap: 0.75rem; }

        .score-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .score-header {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          width: 80px;
          flex-shrink: 0;
        }

        .score-icon { font-size: 1.25rem; }
        .score-name { font-size: 0.85rem; }

        .score-bar-container {
          flex: 1;
          height: 12px;
          background: rgba(255,255,255,0.1);
          border-radius: 6px;
          overflow: hidden;
        }

        .score-bar {
          height: 100%;
          border-radius: 6px;
          transition: width 0.5s;
        }

        .score-value {
          width: 40px;
          text-align: right;
          font-weight: 600;
          font-size: 0.9rem;
        }

        .weak-areas-section {
          background: rgba(239,68,68,0.1);
          border: 1px solid rgba(239,68,68,0.3);
          border-radius: 16px;
          padding: 1.5rem;
          margin-bottom: 1.5rem;
        }

        .weak-areas-section h2 { font-size: 1.1rem; margin-bottom: 1rem; color: #fca5a5; }

        .weak-areas-list { display: flex; flex-direction: column; gap: 0.75rem; }

        .weak-area-card {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          background: rgba(255,255,255,0.03);
          padding: 0.75rem;
          border-radius: 10px;
        }

        .weak-icon { font-size: 1.5rem; }
        .weak-area-card h4 { font-size: 0.95rem; margin-bottom: 0.1rem; }
        .weak-area-card p { font-size: 0.8rem; color: #94a3b8; }

        .recommended-phase {
          background: rgba(255,255,255,0.03);
          border-radius: 16px;
          padding: 1.5rem;
          margin-bottom: 1.5rem;
        }

        .recommended-phase h2 { font-size: 1.1rem; margin-bottom: 1rem; }

        .phase-recommendation {
          border: 2px solid;
          border-radius: 14px;
          padding: 1.25rem;
        }

        .phase-rec-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 0.75rem;
        }

        .phase-rec-icon { font-size: 2rem; }
        .phase-rec-header h3 { font-size: 1.2rem; }
        .phase-rec-header p { font-size: 0.85rem; color: #94a3b8; }

        .phase-philosophy {
          font-style: italic;
          color: #a78bfa;
          margin-bottom: 0.75rem;
        }

        .phase-rec-desc { font-size: 0.9rem; color: #cbd5e1; line-height: 1.6; }

        .results-actions { margin-top: 1.5rem; }

        /* Dashboard */
        .dashboard-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .dashboard-header h1 { font-size: 1.3rem; }

        .mini-articulation {
          background: rgba(255,255,255,0.03);
          border-radius: 14px;
          padding: 1rem;
          margin-bottom: 1rem;
        }

        .mini-articulation h3 { font-size: 0.9rem; margin-bottom: 0.75rem; }

        .mini-scores {
          display: flex;
          justify-content: space-around;
        }

        .mini-score {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.25rem;
          font-size: 0.8rem;
        }

        .mini-score span:first-child { font-size: 1.25rem; }
        .mini-score span:last-child { color: var(--color); font-weight: 600; }

        .current-phase-card {
          background: rgba(255,255,255,0.03);
          border: 2px solid;
          border-radius: 18px;
          padding: 1.25rem;
          margin-bottom: 1.5rem;
        }

        .phase-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 0.75rem;
          flex-wrap: wrap;
        }

        .phase-icon { font-size: 2.25rem; }
        .phase-header h2 { font-size: 1.3rem; }
        .phase-subtitle { font-size: 0.85rem; color: #94a3b8; }

        .phase-duration-badge {
          background: rgba(255,255,255,0.1);
          padding: 0.4rem 0.8rem;
          border-radius: 16px;
          font-size: 0.8rem;
          margin-left: auto;
        }

        .phase-philosophy-text {
          font-style: italic;
          color: #a78bfa;
          margin-bottom: 0.5rem;
          font-size: 0.9rem;
        }

        .phase-description {
          color: #cbd5e1;
          font-size: 0.9rem;
          line-height: 1.6;
          margin-bottom: 1rem;
        }

        .progress-section {
          background: rgba(0,0,0,0.2);
          padding: 0.75rem;
          border-radius: 10px;
        }

        .progress-header {
          display: flex;
          justify-content: space-between;
          font-size: 0.85rem;
          margin-bottom: 0.4rem;
        }

        .progress-percent { font-weight: 600; color: #60a5fa; }

        .assessments-section, .outcomes-section, .tasks-section, .tips-section {
          background: rgba(255,255,255,0.02);
          border-radius: 14px;
          padding: 1.25rem;
          margin-bottom: 1rem;
        }

        .assessments-section h3, .outcomes-section h3, .tasks-section h3, .tips-section h3 {
          font-size: 1rem;
          margin-bottom: 0.75rem;
        }

        .assessment-list {
          list-style: none;
          font-size: 0.85rem;
          color: #cbd5e1;
        }

        .assessment-list li {
          padding: 0.35rem 0;
          padding-left: 1.25rem;
          position: relative;
        }

        .assessment-list li::before {
          content: '📋';
          position: absolute;
          left: 0;
          font-size: 0.7rem;
        }

        .outcomes-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 0.5rem;
        }

        .outcome-item {
          font-size: 0.85rem;
          color: #a7f3d0;
          padding: 0.35rem 0;
        }

        .tasks-list { display: flex; flex-direction: column; gap: 0.6rem; }

        .task-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.75rem;
          background: rgba(255,255,255,0.02);
          border-radius: 10px;
          cursor: pointer;
          transition: background 0.2s;
          position: relative;
        }

        .task-item:hover { background: rgba(255,255,255,0.05); }
        .task-item.completed { opacity: 0.5; }
        .task-item.completed .task-text { text-decoration: line-through; }

        .task-checkbox {
          width: 22px;
          height: 22px;
          border: 2px solid rgba(255,255,255,0.3);
          border-radius: 5px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.8rem;
          flex-shrink: 0;
        }

        .task-item.completed .task-checkbox {
          background: #3b82f6;
          border-color: #3b82f6;
        }

        .task-content { flex: 1; }
        .task-text { font-size: 0.9rem; display: block; }
        .task-category {
          font-size: 0.7rem;
          color: #94a3b8;
          background: rgba(255,255,255,0.05);
          padding: 0.15rem 0.4rem;
          border-radius: 4px;
          display: inline-block;
          margin-top: 0.25rem;
        }

        .required-badge {
          background: #ef4444;
          color: white;
          padding: 0.15rem 0.4rem;
          border-radius: 4px;
          font-size: 0.6rem;
          font-weight: 600;
        }

        .tips-list {
          list-style: none;
          font-size: 0.85rem;
          color: #cbd5e1;
        }

        .tips-list li {
          padding: 0.35rem 0;
          padding-left: 1.25rem;
          position: relative;
        }

        .tips-list li::before {
          content: '→';
          position: absolute;
          left: 0;
          color: #60a5fa;
        }

        .action-buttons {
          display: flex;
          gap: 0.75rem;
          margin-top: 0.5rem;
        }

        .consult-button, .phases-button {
          flex: 1;
          padding: 0.9rem;
          border-radius: 10px;
          font-size: 0.9rem;
          font-weight: 500;
          cursor: pointer;
          font-family: inherit;
        }

        .consult-button {
          background: linear-gradient(135deg, #3b82f6, #8b5cf6);
          border: none;
          color: white;
        }

        .phases-button {
          background: transparent;
          border: 2px solid rgba(255,255,255,0.15);
          color: #f1f5f9;
        }

        .next-phase-prompt {
          margin-top: 1.5rem;
          background: linear-gradient(135deg, rgba(16,185,129,0.15), rgba(52,211,153,0.1));
          border: 1px solid rgba(16,185,129,0.3);
          border-radius: 14px;
          padding: 1.25rem;
          text-align: center;
        }

        .next-phase-prompt p { margin-bottom: 0.75rem; }

        .next-phase-prompt button {
          background: #10b981;
          border: none;
          color: white;
          padding: 0.6rem 1.25rem;
          border-radius: 8px;
          cursor: pointer;
          font-family: inherit;
        }

        /* Phases View */
        .roadmap-intro {
          text-align: center;
          color: #94a3b8;
          margin-bottom: 1.5rem;
          font-size: 0.9rem;
          line-height: 1.6;
        }

        .phases-list { display: flex; flex-direction: column; gap: 0.75rem; }

        .phase-card {
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 14px;
          padding: 1rem;
          cursor: pointer;
          transition: all 0.2s;
        }

        .phase-card:hover { background: rgba(255,255,255,0.04); }

        .phase-card.current {
          border-color: var(--phase-color);
          box-shadow: 0 0 15px rgba(59,130,246,0.15);
        }

        .phase-card-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .phase-step-number {
          width: 28px;
          height: 28px;
          background: var(--phase-color);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 0.85rem;
          flex-shrink: 0;
        }

        .phase-icon-wrapper { font-size: 1.5rem; }

        .phase-info { flex: 1; }
        .phase-info h3 { font-size: 1.05rem; }
        .phase-info p { font-size: 0.8rem; color: #94a3b8; }

        .phase-meta { text-align: right; }
        .phase-meta .duration { font-size: 0.75rem; color: #94a3b8; display: block; }
        .mini-progress { font-size: 0.85rem; color: #60a5fa; font-weight: 600; }

        .phase-philosophy-preview {
          font-size: 0.8rem;
          color: #a78bfa;
          font-style: italic;
          margin-top: 0.5rem;
          padding-left: 2.5rem;
        }

        .phase-details {
          margin-top: 1rem;
          padding-top: 1rem;
          border-top: 1px solid rgba(255,255,255,0.08);
        }

        .phase-desc { font-size: 0.85rem; color: #cbd5e1; line-height: 1.5; margin-bottom: 1rem; }

        .phase-curriculum-section, .phase-outcomes-section { margin-bottom: 1rem; }

        .phase-curriculum-section h4, .phase-outcomes-section h4 {
          font-size: 0.85rem;
          margin-bottom: 0.5rem;
          color: #e2e8f0;
        }

        .curriculum-chips { display: flex; flex-wrap: wrap; gap: 0.4rem; }

        .curriculum-chip {
          background: rgba(59,130,246,0.15);
          padding: 0.25rem 0.6rem;
          border-radius: 10px;
          font-size: 0.75rem;
          color: #93c5fd;
        }

        .phase-outcomes-section ul {
          list-style: none;
          font-size: 0.8rem;
          color: #a7f3d0;
        }

        .phase-outcomes-section li { padding: 0.2rem 0; }

        .go-to-phase {
          background: var(--phase-color);
          border: none;
          color: white;
          padding: 0.6rem 1.25rem;
          border-radius: 8px;
          cursor: pointer;
          font-family: inherit;
          font-size: 0.9rem;
        }

        /* Consultation */
        .consultation-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .consultation-header h1 { font-size: 1.3rem; }

        .consultation-intro { text-align: center; padding: 1.5rem 0; }
        .intro-icon { font-size: 2.5rem; margin-bottom: 0.75rem; }
        .consultation-intro h2 { font-size: 1.25rem; margin-bottom: 0.4rem; }
        .consultation-intro > p { color: #94a3b8; margin-bottom: 1.5rem; font-size: 0.9rem; }

        .common-questions {
          background: rgba(255,255,255,0.02);
          border-radius: 14px;
          padding: 1.25rem;
          text-align: left;
        }

        .common-questions h3 { font-size: 0.95rem; margin-bottom: 0.75rem; }

        .questions-grid { display: flex; flex-wrap: wrap; gap: 0.5rem; }

        .question-chip {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.1);
          padding: 0.6rem 0.9rem;
          border-radius: 16px;
          color: #cbd5e1;
          font-size: 0.8rem;
          cursor: pointer;
          font-family: inherit;
          transition: all 0.2s;
        }

        .question-chip:hover {
          background: rgba(139,92,246,0.15);
          border-color: rgba(139,92,246,0.3);
        }

        .chat-container { flex: 1; display: flex; flex-direction: column; }

        .chat-messages {
          flex: 1;
          overflow-y: auto;
          padding: 0.75rem 0;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .message { display: flex; gap: 0.6rem; max-width: 85%; }
        .message.user { align-self: flex-end; flex-direction: row-reverse; }

        .message-avatar {
          width: 32px;
          height: 32px;
          background: rgba(255,255,255,0.1);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          font-size: 0.9rem;
        }

        .message-content {
          background: rgba(255,255,255,0.05);
          border-radius: 14px;
          padding: 0.85rem;
          font-size: 0.9rem;
          line-height: 1.5;
        }

        .message.user .message-content { background: linear-gradient(135deg, #3b82f6, #8b5cf6); }
        .message.assistant .message-content { white-space: pre-wrap; }

        .typing-indicator { display: flex; gap: 3px; }
        .typing-indicator span {
          width: 6px;
          height: 6px;
          background: #94a3b8;
          border-radius: 50%;
          animation: typing 1.4s infinite;
        }
        .typing-indicator span:nth-child(2) { animation-delay: 0.2s; }
        .typing-indicator span:nth-child(3) { animation-delay: 0.4s; }

        @keyframes typing {
          0%, 60%, 100% { opacity: 0.3; }
          30% { opacity: 1; transform: translateY(-3px); }
        }

        .chat-input-container {
          display: flex;
          gap: 0.6rem;
          padding: 0.85rem;
          background: rgba(255,255,255,0.03);
          border-radius: 14px;
          margin-top: 0.75rem;
        }

        .chat-input-container input {
          flex: 1;
          background: transparent;
          border: none;
          outline: none;
          color: #f1f5f9;
          font-size: 0.95rem;
          font-family: inherit;
        }

        .chat-input-container input::placeholder { color: #64748b; }

        .chat-input-container button {
          background: linear-gradient(135deg, #3b82f6, #8b5cf6);
          border: none;
          color: white;
          padding: 0.6rem 1.1rem;
          border-radius: 8px;
          cursor: pointer;
          font-family: inherit;
        }

        .chat-input-container button:disabled { opacity: 0.4; }

        .new-chat-button {
          background: transparent;
          border: 1px solid rgba(255,255,255,0.15);
          color: #94a3b8;
          padding: 0.6rem;
          border-radius: 8px;
          margin-top: 0.75rem;
          cursor: pointer;
          font-family: inherit;
        }

        @media (max-width: 600px) {
          .feature-cards { grid-template-columns: repeat(2, 1fr); gap: 0.6rem; }
          .outcomes-grid { grid-template-columns: 1fr; }
          .action-buttons { flex-direction: column; }
        }
      `}</style>

      {currentView === 'home' && <HomeView />}
      {currentView === 'articulation' && <ArticulationView />}
      {currentView === 'assessment' && <AssessmentView />}
      {currentView === 'results' && <ResultsView />}
      {currentView === 'dashboard' && <DashboardView />}
      {currentView === 'phases' && <PhasesView />}
      {currentView === 'consultation' && <ConsultationView />}
    </div>
  );
}
