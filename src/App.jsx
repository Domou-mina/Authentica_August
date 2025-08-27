import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MBTI_RESULTS } from "./mbtiResults";
import { MBTI_RESULTS_EN } from "./mbtiResultsEn";

const QUESTIONS = [
  {
    question: <>커피를 한 입 마셨을 때 <br />어떤 향이 더 마음에 드세요?</>,
    options: [
      { label: <>입 안 가득 향이 확 퍼지는,<br /> 존재감 있는 커피</>, value: "E" },
      { label: <>조용히 퍼지며 은은하게 <br /> 느껴지는 섬세한 향</>, value: "I" }
    ]
  },
  {
    question: <>평소 커피를 어떤 기준으로 <br />선택하세요?</>,
    options: [
      { label: <>합리적인 가격대에 매일 마셔도 <br />  좋은 맛이면 만족</>, value: "N" },
      { label: <>가격이 좀 있어도 특별한 경험이 <br /> 느껴지는 커피가 좋아요</>, value: "S" }
    ]
  },
  {
    question: <>커피 향미 중 어떤 쪽이 <br />더 끌리세요?</>,
    options: [
      { label: <>고소하고 너티한 맛, <br /> 견과류나 초콜릿 같은 향</>, value: "T" },
      { label: <>상큼하고 과일 향 도는 <br /> 산뜻한 커피</>, value: "F" }
    ]
  },
  {
    question: <>커피가 줄 수 있는 힘 중, <br />어떤 게 더 필요하세요?</>,
    options: [
      { label: <>활기를 주고 기분을 끌어올려주는 커피</>, value: "E" },
      { label: <>차분하게 마음을 정리해주는 커피</>, value: "I" }
    ]
  },
  {
    question: <>어떤 커피가 더 매력적인가요?</>,
    options: [
      { label: <>강렬하고 또렷한 캐릭터가 있는 커피</>, value: "E" },
      { label: <>자연스럽고 섬세하게 다가오는 커피</>, value: "I" }
    ]
  }
];

const QUESTIONS_EN = [
  {
    question: <>What kind of flavor <br />do you prefer when you take a sip of coffee?</>,
    options: [
      { label: <>Flavor that fills your mouth <br />and has a strong presence</>, value: "E" },
      { label: <>Flavor that is subtle and delicate</>, value: "I" }
    ]
  },
  {
    question: <>What is your usual criteria <br />for choosing coffee?</>,
    options: [
      { label: <>Affordable price and good taste <br />for daily consumption</>, value: "N" },
      { label: <>Special experience and <br />unique flavor, even if it's a bit pricey</>, value: "S" }
    ]
  },
  {
    question: <>Which flavor profile do you<br /> prefer in your coffee?</>,
    options: [
      { label: <>Nutty and chocolatey flavors, <br />like hazelnut or caramel</>, value: "T" },
      { label: <>Fruity and floral flavors, <br />like citrus or berries</>, value: "F" }
    ]
  },
  {
    question: <>Which power do you need more from coffee?</>,
    options: [
      { label: <>Coffee that energizes <br />and lifts your mood</>, value: "E" },
      { label: <>Coffee that calms <br />and organizes your mind</>, value: "I" }
    ]
  },
  {
    question: <>Which coffee is more attractive to you?</>,
    options: [
      { label: <>Coffee with a strong<br /> and clear character</>, value: "E" },
      { label: <>Coffee that approaches naturally<br /> and delicately</>, value: "I" }
    ]
  }
];

function getResultType(answers) {
  // Only 5 questions, E/I appears 3 times, N/S and T/F 1 time each. All results are P (no J question).
  let eCount = 0, iCount = 0, nCount = 0, sCount = 0, tCount = 0, fCount = 0;
  answers.forEach((ans, idx) => {
    if (ans === "E") eCount++;
    if (ans === "I") iCount++;
    if (ans === "N") nCount++;
    if (ans === "S") sCount++;
    if (ans === "T") tCount++;
    if (ans === "F") fCount++;
  });
  const eOrI = eCount >= 2 ? "E" : "I";
  const nOrS = nCount >= sCount ? "N" : "S";
  const tOrF = tCount >= fCount ? "T" : "F";
  return eOrI + nOrS + tOrF + "P"; // Always P
}

const LETTER_DESCRIPTIONS = {
  E: {
    section: "E vs I – 커피 향의 존재감",
    title: (
      <>
        E (Expressive):<br />향이 선명하고<br />확실한 커피
      </>
    ),
    desc: (
      <>
        한 입 마셨을 때 향이 확 퍼지고,<br />
        존재감이 느껴지는 커피를 좋아해요.
      </>
    )
  },
  I: {
    section: "E vs I – 커피 향의 존재감",
    title: (
      <>
        I (Intimate):<br />향이 은은하고<br />
        섬세한 커피
      </>
    ),
    desc: (
      <>
        향이 조용히 스며들듯 퍼지고,<br />
        마실수록 깊이 느껴지는<br />
        섬세한 커피를 선호해요.
      </>
    )
  },
  N: {
    section: "N vs S – 커피의 포지션 (일상 vs 특별함)",
    title: (
      <>
        N (Normal):<br />데일리하게<br />
        부담 없이 즐기는 커피
      </>
    ),
    desc: (
      <>
        일상 속에서 자주 마실 수 있고,<br />
        가격대도 합리적인 커피를 선호해요.
      </>
    )
  },
  S: {
    section: "N vs S – 커피의 포지션 (일상 vs 특별함)",
    title: (
      <>
        S (Special):<br />특별한 경험을 주는<br />
        프리미엄 커피
      </>
    ),
    desc: (
      <>
        커피 한 잔에서도 새로운 향미와<br />
        고급스러움을 느끼고 싶어요.
      </>
    )
  },
  T: {
    section: "T vs F – 풍미 성향",
    title: (
      <>
        T (Nutty):<br />고소하고 너티한 맛이<br />
        중심인 커피
      </>
    ),
    desc: (
      <>
        견과류, 다크초콜릿 같은<br />
        고소한 풍미가 입에 잘 맞아요.
      </>
    )
  },
  F: {
    section: "T vs F – 풍미 성향",
    title: (
      <>
        F (Fruity):<br />산뜻하고 과일 향<br />
        중심의 커피
      </>
    ),
    desc: (
      <>
        복숭아, 베리, 감귤처럼 상큼하고<br />
        과일 향 도는 커피를 좋아해요.
      </>
    )
  },
  J: {
    section: "J vs P – 추출 스타일과 무게감",
    title: (
      <>
        J (Jet):<br />에스프레소 기반의<br />
        진하고 묵직한 커피
      </>
    ),
    desc: (
      <>
        아메리카노, 라떼처럼 깊은 맛과<br />
        바디감이 있는 커피를 선호해요.
      </>
    )
  },
  P: {
    section: "J vs P – 추출 스타일과 무게감",
    title: (
      <>
        P (Pour-over):<br />필터커피 기반의<br />
        맑고 산뜻한 커피
      </>
    ),
    desc: (
      <>
        핸드드립이나 브루잉처럼 깔끔하고<br />
        가벼운 맛을 선호해요.
      </>
    )
  }
};

function formatMBTI(type) {
  return type.split('').join('-');
}

const RESULT_SUMMARY = {
  ENTJ: {
    label: "ENTJ",
    desc: <>향이 선명하고 고소하며,<br />진하고 묵직한 데일리용 커피</>
  },
  ENTP: {
    label: "ENTP",
    desc: <>향이 선명하고 고소하며, <br />합리적인 가격대의 깔끔한 드립 커피</>
  },
  ENFJ: {
    label: "ENFJ",
    desc: <>향이 선명하고 과일 향이 느껴지는, <br />가격 부담 없이 즐길 수 있는 바디감 있는 커피</>
  },
  ENFP: {
    label: "ENFP",
    desc: <>향이 강하고 산뜻한 과일 향이 깔끔하게 전달되는,<br />일상적으로 즐기기 좋은 드립 커피</>
  },
  ESTJ: {
    label: "ESTJ",
    desc: <><b>향이 선명하고 고소하며</b>,<br />묵직한 프리미엄 커피</>
  },
  ESTP: {
    label: "ESTP",
    desc: <>향이 강하고 고소하며,<br />산뜻한 프리미엄 드립 커피</>
  },
  ESFJ: {
    label: "ESFJ",
    desc: <>향이 강하고 과일 향이 조화로운,<br />바디감 있는 프리미엄 커피</>
  },
  ESFP: {
    label: "ESFP",
    desc: <>향이 풍부하고 산뜻한 과일 향이 돋보이는 <br />프리미엄 드립 커피</>
  },
  INTJ: {
    label: "INTJ",
    desc: <>향이 은은하고 고소하며, 진한 맛을<br />부담 없이 즐길 수 있는 커피</>
  },
  INTP: {
    label: "INTP",
    desc: <>향이 은은하고 고소하며,<br />합리적인 가격대의 데일리 드립 커피</>
  },
  INFJ: {
    label: "INFJ",
    desc: <>향이 은은하고 과일 향이 부드럽게 퍼지는,<br />일상에 잘 어울리는 바디감 있는 커피</>
  },
  INFP: {
    label: "INFP",
    desc: <>향이 은은하고 산뜻한 과일 향이 깔끔한,<br />가성비 좋은 드립 커피</>
  },
  ISTJ: {
    label: "ISTJ",
    desc: <>향이 은은하고 고소하며,<br />묵직한 프리미엄 커피</>
  },
  ISTP: {
    label: "ISTP",
    desc: <>향이 은은하고 고소하며,<br />클린한 프리미엄 드립 커피</>
  },
  ISFJ: {
    label: "ISFJ",
    desc: <>향이 은은하고 과일 향이 조화로운,<br />바디감 있는 프리미엄 커피</>
  },
  ISFP: {
    label: "ISFP",
    desc: <>향이 은은하고 산뜻한 과일 향이 깔끔한<br />프리미엄 드립 커피</>
  }
};

export default function App() {
  const [isStarted, setIsStarted] = useState(false);
  const [language, setLanguage] = useState("ko");
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const result = getResultType(answers);

  useEffect(() => {
    console.log("🪵 [디버그] step 값:", step);
    console.log("🪵 [디버그] answer 배열:", answers);

    if (step === (language === "ko" ? QUESTIONS.length : QUESTIONS_EN.length)) {
      const result = getResultType(answers);
      // GA4 결과 페이지 이벤트
      if (typeof window.gtag === 'function') {
        // 기존 show_result 이벤트
        window.gtag('event', 'show_result', {
          event_category: 'CoffeeTest',
          event_label: result
        });
        // MBTI + 커피 측정항목 이벤트
        let coffee = '';
        if (language === 'en') {
          coffee = MBTI_RESULTS_EN[result]?.main?.coffee || '';
        } else {
          coffee = MBTI_RESULTS[result]?.main?.coffee || '';
        }
        window.gtag('event', 'mbti_result', {
          event_category: 'MBTI_Coffee',
          mbti: result,
          coffee: coffee
        });
      }
      console.log("📤 postMessage 발송:", result);
      if (result !== "INFJ") {
        window.parent.postMessage({ type: 'SHOW_PRODUCTS', mbti: result }, 'https://authenticacoffee.com');
      }
    }
  }, [step, answers, language]);

  const handleSelect = (value) => {
    const newAnswers = [...answers];
    newAnswers[step] = value;
    setAnswers(newAnswers);
    setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };


const J_BEANS = [
  'AUTHENTICA House Blend', '어센티카 하우스 블렌드',
  'Floral Vanilla Blend', '플로럴 바닐라 블렌드',
  'Guatemala Blend', '과테말라 블렌드',
  'Golden Honey Blend', '골든 허니 블렌드',
  'Tropical Floral Blend', '트로피칼 플로럴 블렌드',
  'Colombia Cofinet Caturra Sugarcane Decaf', '콜롬비아 코피넷 카투라 슈가케인 디카페인'
];
const J_MBTIS = ['INFJ', 'ENFJ', 'ENTJ', 'INTJ', 'INTJ-D'];

const ResultCard = ({ resultType, language = 'ko' }) => {
  const result = language === 'en' ? MBTI_RESULTS_EN[resultType] : MBTI_RESULTS[resultType];
  // 메인 커피가 J 계열이면 null 반환
  if (!result || J_MBTIS.some(j => resultType.startsWith(j)) || J_BEANS.some(bean => (result.main.coffee||'').replace(/<[^>]+>/g, '').trim().includes(bean))) return null;
  return (
    <div
      className="bg-white shadow-[0_4px_24px_0_rgba(0,0,0,0.08)] rounded-2xl px-6 sm:px-12 py-8 text-left relative w-[430px] max-w-[95vw] mx-auto mt-0 border border-[#ececec]"
      style={{ minHeight: 520, fontFamily: 'NanumSquareNeo, sans-serif' }}
    >
      {/* MBTI 타입 및 디바이더 */}
            {/* 추천커피 소제목 및 커피명 */}
      <div className="mb-0.5">
        <span className="block text-[19px] font-bold text-[#121212] mb-0.5 leading-[1.25]"
          style={{ fontFamily: 'NanumSquareNeo, sans-serif' }}>
          {language === 'en' ? 'Recommended Coffee' : '추천커피'}
        </span>
        <div className="border-t border-[#121212] my-3.5"></div>
        {result.main.coffee.includes('<br') ? (
  <span
    className="block text-[20px] font-extrabold text-[#121212] mb-4 leading-[1.23]"
    style={language === 'en' ? { fontFamily: 'FilsonPro, sans-serif' } : { fontFamily: 'NanumSquareNeo, sans-serif' }}
    dangerouslySetInnerHTML={{ __html: result.main.coffee }}
  />
) : (
  <span
    className="block text-[20px] font-extrabold text-[#121212] mb-4 leading-[1.23]"
    style={language === 'en' ? { fontFamily: 'FilsonPro, sans-serif' } : { fontFamily: 'NanumSquareNeo, sans-serif' }}
  >
    {result.main.coffee}
  </span>
)}
      </div>
      

      {/* 설명 */}
      <div className="mb-14">
        {result.main.desc.map((line, i) => (
          <div
            key={i}
            className="text-[16px] text-[#121212] leading-[1.55] tracking-tight mb-0 whitespace-pre-line"
            style={{
              fontFamily: 'NanumSquareNeo, sans-serif',
              marginBottom: i === result.main.desc.length - 1 ? 0 : '0.1em',
              ...(language === 'en' ? { letterSpacing: '0.2%' } : {})
            }}
            dangerouslySetInnerHTML={{ __html: line }}
          />
        ))}
      </div>
      {/* 디바이더 */}
      
      {/* 또 다른 추천 */}
      <div className="mb-3">
        <span className="block text-[17px] font-medium text-[#121212] mb-2 leading-[1.6]" style={{ fontFamily: 'NanumSquareNeo, sans-serif' }}>
          {language === 'en' ? 'Also Recommended' : '또 다른 추천'}
          <div className="border-t border-[#d9d9d9] my-2.5"></div>
        </span>
        <div className="space-y-3">
          {result.sub.filter(item => {
  // MBTI가 J 계열이거나 커피명이 J_BEANS에 포함되면 제외
  if ((item.mbti && J_MBTIS.some(j => item.mbti.startsWith(j))) || J_BEANS.some(bean => (item.coffee||'').replace(/<[^>]+>/g, '').trim().includes(bean))) return false;
  const txt = (item.title + ' ' + item.coffee).toLowerCase();
  // 기존의 더치/제트 필터도 유지
  return (
    !txt.includes('더치') &&
    !txt.includes('dutch') &&
    !txt.includes('cold drip') &&
    !txt.includes('제트') &&
    !txt.includes('jet') &&
    !/\bj\b|j-bean|j 계열/.test(txt)
  );
}).map((item, idx) => (
  <div key={idx} className="mb-1">
    <span className="block text-[15px] text-[#888] leading-[1.5] mb-0.5" style={{ fontFamily: 'NanumSquareNeo, sans-serif' }}>{item.title}</span>
    {item.coffee.includes('<br') ? (
      <span
        className="block text-[16px] font-bold text-[#121212] leading-[1.5]"
        style={language === 'en' ? { fontFamily: 'FilsonPro, sans-serif' } : { fontFamily: 'NanumSquareNeo, sans-serif' }}
        dangerouslySetInnerHTML={{ __html: item.coffee }}
      />
    ) : (
      <span
        className="block text-[16px] font-bold text-[#121212] leading-[1.5]"
        style={language === 'en' ? { fontFamily: 'FilsonPro, sans-serif' } : { fontFamily: 'NanumSquareNeo, sans-serif' }}
      >
        {item.coffee}
      </span>
    )}
  </div>
))}
        </div>
      </div>
    </div>
  );
};


  return (
    <div
      className="w-full max-w-md mx-auto flex flex-col items-center py-12 pt-5"
      style={{
        fontFamily: 'NanumSquareNeo, sans-serif',
        marginTop: 0,
        paddingTop: 0
      }}
    >
      <AnimatePresence mode="wait">
        {!isStarted ? (
          <motion.div
            key="start"
            initial={{ opacity: 0, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="bg-[#fff] w-full flex flex-col items-center pt-0"
          >
            <div className="bg-[#fcf9f9] rounded-2xl shadow-lg px-6 sm:px-12 py-14 flex flex-col items-center w-[430px] max-w-[95vw] mx-auto mt-0 border border-[#ececec]"
                style={{ marginTop: 0, fontFamily: 'NanumSquareNeo, sans-serif' }}>
              <div className="mb-8 text-center text-[#121212] text-[22px] font-semibold leading-tight" style={{ fontFamily: 'NanumSquareNeo, sans-serif', lineHeight: 1.33 }}>
                Find My Coffee<br />at AUTHENTICA
              </div>
              <button
                onClick={() => {
  if (typeof window.gtag === 'function') {
    window.gtag('event', 'start_test', {
      event_category: 'CoffeeTest',
      event_label: 'ko'
    });
  }
  setLanguage("ko");
  setIsStarted(true);
}}
                className="w-[220px] h-[48px] rounded-full border border-[#121212] text-[18px] font-medium text-[#121212] mb-4 bg-white hover:bg-[#121212] hover:text-white transition-colors duration-150"
                style={{ fontFamily: 'NanumSquareNeo, sans-serif' }}
              >
                한국어
              </button>
              <button
                onClick={() => {
  if (typeof window.gtag === 'function') {
    window.gtag('event', 'start_test', {
      event_category: 'CoffeeTest',
      event_label: 'en'
    });
  }
  setLanguage("en");
  setIsStarted(true);
}}
                className="w-[220px] h-[48px] rounded-full border border-[#121212] text-[18px] font-medium text-[#121212] bg-white hover:bg-[#121212] hover:text-white transition-colors duration-150"
                style={{ fontFamily: 'NanumSquareNeo, sans-serif' }}
              >
                English
              </button>
            </div>
          </motion.div>
        ) : step < (language === "ko" ? QUESTIONS.length : QUESTIONS_EN.length) ? (
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="bg-[#fdfafa] shadow-xl rounded-2xl p-8 pt-20 text-center relative w-full max-w-[95vw] min-w-0 mx-auto px-4 sm:px-8"
          >
            <button
              onClick={() => {
                if (step === 0) {
                  setIsStarted(false);
                  setStep(0);
                  setAnswers([]);
                } else {
                  handleBack();
                }
              }}
              className="absolute left-4 top-4 pt-1 pb-[72px]"
              aria-label="뒤로가기"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M15 6L9 12L15 18" stroke="#575757" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <h2 className="font-medium text-xl mb-2">{(language === "ko" ? QUESTIONS[step].question : QUESTIONS_EN[step].question)}</h2>
            <div className="border-t border-gray-300 my-4"></div>
            {(language === "ko" ? QUESTIONS[step].options : QUESTIONS_EN[step].options).map((opt, i) => (
              <button
                key={i}
                onClick={() => handleSelect(opt.value)}
                className="w-full mt-4 h-[72px] flex items-center justify-center rounded-full border border-[#121212] text-[14px] sm:text-[15px] font-normal text-[#121212] hover:bg-[#121212] hover:text-white"
              >
                {opt.label}
              </button>
            ))}
          </motion.div>
        ) : (
          <ResultCard resultType={result} language={language} />
        )}
      </AnimatePresence>
    </div>
  );
}