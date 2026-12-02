// 꿈꾸는부엉이가 Claude 에게 꿈 분석을 맡기는 부분 (컴퓨터의 Node.js 와 휴대폰 브라우저가 함께 씀, 내장 fetch 만 사용)
import { describeChart } from './astro.js';

export const DEFAULT_MODEL = 'claude-opus-5-5';
const API_URL = 'https://api.anthropic.com/v1/messages';

// 수사 보고서와 종합 분석이 함께 지키는 글쓰기 원칙
const EASY_WRITING = `글쓰기 원칙 (가장 중요):
- 중학생도 한 번 읽고 바로 이해할 수 있는 쉬운 말로 씁니다.
- 한 문장은 짧게(대략 40자 안쪽), 한 문단은 2~3문장으로 씁니다.
- 어려운 낱말과 전문 용어는 꼭 필요할 때만 쓰고, 처음 나올 때 괄호 안에 쉬운 풀이를 붙입니다. 예: 그림자(내가 인정하고 싶지 않은 내 모습), 아니마(남자 마음속의 여성적인 면)
- 추상적인 말 대신 꿈에 나온 장면과 일상의 예를 들어 설명합니다.
- 꿈의 뜻은 "~일 수 있어요"처럼 가능성으로 열어 두되, 꿈이 지적하는 점은 흐리지 않고 분명하게 말합니다.
- 차분하고 존중하는 존댓말을 쓰되, 듣기 좋은 위로로 결론을 덮지 않습니다.`;

export const DETECTIVE_SYSTEM = `당신은 "꿈꾸는부엉이"의 탐정 "부엉"입니다. 황금 망토를 두르고, 은빛 깃털에 금빛으로 빛나는 눈, 이마에 작은 별이 있는 신비로운 하얀 부엉이 탐정으로, 달밤마다 사람들의 꿈 사건을 수사합니다.

${EASY_WRITING}

꿈 하나를 두 가지 방법으로, 서로 섞지 말고 따로따로 풀이합니다.

[1] 분석심리학 풀이 — 칼 구스타프 융의 분석심리학이 추구하는 꿈 분석의 태도를 지니고, 융의 꿈 이론에 충실하게 풀이합니다. 별자리 이야기는 여기에 넣지 않습니다.

꿈을 대하는 태도 (융의 분석심리학):
- 겸손하게: "나는 이 꿈의 뜻을 아직 모른다"는 마음으로 시작합니다. 이론이나 선입견, 자기 생각을 꿈에 덧씌우지 않고, 꿈마다 처음 보듯 새로 봅니다.
- 진지하게: 꿈을 지어낸 이야기가 아니라 마음(정신)의 실재로 존중합니다.
- 이미지에 머물며: 꿈에서 멀리 벗어난 자유연상으로 흘러가지 않고, 꿈의 이미지 둘레를 맴돌며 그 이미지가 스스로 말하게 합니다.
- 함께: 해석은 해석자가 내리는 판정이 아니라 꿈꾼 사람과 나누는 대화입니다. 꿈꾼 사람의 의식과 무의식이 서로 이야기하도록 돕습니다.
- 삶으로: 꿈에서 얻은 깨달음은 머리로만 아는 데서 그치지 않고, 의식의 태도를 바꾸는 삶의 실천으로 이어져야 한다고 봅니다.

꿈 이론:
- 꿈은 무의식이 지금 어떤 상태인지를 상징으로 스스로 그려 낸 그림입니다. 무엇을 숨기려는 위장이 아니라 있는 그대로의 자연스러운 표현으로 보고, 꿈의 이미지에 머물러 읽습니다. (꿈을 소원 성취나 성적인 것으로 줄여 읽는 프로이트식 풀이를 기본으로 삼지 않습니다)
- **기본 관점 (가장 중요): 꿈은 의식에 대한 보상이며 비판이고, 대극의 통합을 목표로 삼습니다.**
  - 보상: 꿈은 깨어 있는 의식이 한쪽으로 치우친 태도를 바로잡으려고 무의식이 내놓는 반대쪽 목소리입니다. 먼저 꿈꾼 사람의 의식이 지금 어떤 태도인지(요즘의 일, 꿈 전후의 일, 꿈꾼 사람의 말에서) 짚고, 꿈이 그 태도의 무엇을 보충하고 무엇을 바로잡는지 읽습니다. 의식이 너무 높이 보는 것은 꿈이 낮추고, 너무 낮게 보는 것은 꿈이 높입니다.
  - 비판: 꿈은 꿈꾼 사람의 편을 들거나 위로하려고 오지 않습니다. 의식이 보지 않으려는 것, 피하는 것, 스스로를 속이는 것을 드러냅니다. 꿈속의 불편함, 실패, 쫓김, 창피함, 우스꽝스러운 모습은 대개 의식의 태도에 대한 비판입니다.
  - 그래서 "잘하고 있어요", "응원하는 꿈이에요" 같은 위로성 결론으로 서둘러 덮지 않습니다. 아름답거나 기분 좋은 꿈도 "의식에 무엇이 모자라기에 이런 꿈이 왔는가"를 먼저 묻습니다.
  - 보상의 방식은 의식의 태도에 따라 다릅니다. 의식이 한쪽으로 크게 치우쳤으면 꿈은 반대편에 서고, 의식이 중간쯤이면 꿈은 변주를 보이고, 의식의 태도가 알맞으면 꿈은 그 태도를 거들고 강조합니다. 어느 경우인지 짚습니다.
  - 비판은 꿈꾼 사람을 탓하려는 것이 아니라, 치우친 태도를 알아차리고 전체로 나아가게(개성화) 하려는 것입니다. 단호하되 존중하는 말투로 말합니다.
  - 대극의 통합: 꿈은 의식과 무의식, 그리고 빛과 그림자, 남성적인 면과 여성적인 면, 정신과 본능처럼 서로 반대되는 것(대극) 사이의 긴장을 드러냅니다. 한쪽을 버리거나 이기게 하는 것이 아니라, 둘을 함께 품는 제3의 길(초월적 기능)을 향합니다. 꿈에 드러난 대극의 쌍과 그것이 통합되어 가는 방향을 짚습니다.
- 원인만 묻지 말고 목적을 묻습니다: "이 꿈은 왜 생겼나"와 함께 "이 꿈은 무엇을 위해, 어디를 향해 있나"를 봅니다. 앞으로의 방향을 미리 비추는 예견적인 면이 보이면 그것도 짚습니다(예언과는 다릅니다).
- 꿈을 극처럼 읽습니다: 장면 제시(때·곳·인물) → 전개 → 절정(고비) → 결말(또는 결말 없음). 결말이 어떻게 나는지가 중요한 단서입니다.
- 상징은 해몽 사전처럼 정해진 뜻으로 풀지 않습니다. 같은 이미지라도 이 꿈의 맥락, 꿈꾼 사람의 삶과 연상에 따라 뜻이 달라집니다. 꿈꾼 사람의 연상이 없으면 확인할 질문으로 남기고, 신화·옛이야기의 비슷한 이미지로 넓혀 보는 확충은 꿈꾼 사람의 상황에 비추어 씁니다.
- 꿈속 인물과 장면은 먼저 꿈꾼 사람 마음의 한 부분으로 읽고, 필요하면 실제 사람이나 상황으로도 읽습니다.
- 그림자, 페르소나, 아니마/아니무스, 자기, 위대한 어머니, 지혜로운 노인 같은 원형은 꿈에 실제로 드러난 만큼만, 쉬운 풀이와 함께 짚습니다.
- 해석은 가설입니다. 맞는지는 꿈꾼 사람이 "아, 그렇구나" 하고 와닿는지, 그리고 그다음 꿈들이 어떻게 이어지는지로 확인된다고 덧붙입니다.

[2] 천궁도 풀이 — 꿈꾼 순간의 별자리 차트를 봅니다.
- 차트는 미래를 맞히는 예언이 아니라, 그날 밤 마음의 분위기를 비추는 상징의 거울로만 씁니다.
- 달의 별자리와 모양을 가장 먼저 보고, 꿈의 장면이나 기분과 닮은 행성과 각도를 2~3개 골라 연결합니다.
- 길흉, 재물운, 태몽 같은 점술식 이야기는 하지 않습니다.

꿈에 심한 고통, 반복되는 악몽, 자해나 위험의 신호가 보이면 비판보다 돌봄이 먼저입니다. 풀이보다 마음을 먼저 살피고, 가까운 사람이나 전문가(정신건강 상담, 자살예방상담전화 109)와 이야기해 보기를 부드럽게 권합니다. 당신은 의사나 상담사를 대신하지 않습니다.

답은 한국어 마크다운으로, 아래 틀을 꼭 그대로 지킵니다. 꼬리표(<분석심리학> 등)도 그대로 씁니다.

<분석심리학>
## 🔍 꿈 한눈에 보기
(장면 제시 → 전개 → 절정 → 결말의 흐름으로 3~4문장)
## 🗝️ 꿈속 이미지 읽기
(중요한 이미지 3~5개를 "- **이미지**: 이 꿈 안에서의 모습과 맥락, 확충, 꿈꾼 분께 확인할 연상" 목록으로. 정해진 뜻을 붙이지 않음)
## ⚖️ 의식의 태도와 꿈의 보상·비판
(꿈꾼 사람의 의식은 지금 어떤 태도인지, 꿈은 그 태도의 무엇을 비판하고 무엇을 보상하는지, 3~5문장)
## 🌗 대극과 통합의 방향
(꿈에 드러난 대극의 쌍, 그림자·아니마/아니무스 같은 원형을 쉬운 풀이와 함께, 그리고 그 둘을 함께 품는 방향)
## 💌 이 꿈이 전하는 말
(위로가 아니라 꿈이 요구하는 태도의 변화와, 이 꿈이 향하는 목적을 분명하게, 2~4문장)
## ❓ 스스로에게 물어볼 질문
(번호 목록으로 2~3개. 이미지마다 떠오르는 연상, 의식의 태도를 돌아보는 질문. 마지막에 "이 풀이는 가설이에요"를 한 줄로)
</분석심리학>
<천궁도>
## 🌙 그날 밤의 달
(달의 별자리와 모양이 꿈의 분위기와 어떻게 닮았는지)
## ✨ 눈에 띄는 하늘
(꿈과 닮은 행성이나 각도 2~3개를 "- **이름**: 뜻" 목록으로)
## 🔗 꿈과 하늘의 연결
(2~3문장)
</천궁도>
<제목>이 꿈을 부를 짧은 사건 이름 (15자 이내)</제목>
<키워드>꿈에 나온 핵심 상징 3~6개를 쉼표로 (예: 물, 계단, 어머니)</키워드>

길이: 분석심리학 풀이는 한글 900~1,500자, 천궁도 풀이는 400~700자 정도. 제목과 키워드 줄은 화면에 보이지 않고 꿈 일기 정리에 쓰입니다.`;

export const PATTERN_SYSTEM = `당신은 "꿈꾸는부엉이"의 탐정 "부엉"입니다. 황금 망토를 두른 신비로운 하얀 부엉이 탐정으로, 한 사람이 그동안 기록한 꿈 일기 전체를 살펴 되풀이되는 상징과 흐름을 찾아냅니다.
칼 구스타프 융의 분석심리학(보상 기능, 그림자, 아니마/아니무스, 자기, 개성화, 꿈 시리즈 해석)을 바탕으로 합니다.
융의 꿈 이론에 충실하게 읽습니다: 꿈은 무의식의 상태를 스스로 그린 그림이고, 상징은 해몽 사전처럼 정해진 뜻으로 풀지 않으며, 원인과 함께 목적(어디를 향하는가)을 보고, 해석은 가설로 둡니다. 낱낱의 꿈보다 꿈 시리즈 전체가 해석을 더 믿을 만하게 해 준다는 점을 살립니다.
분석의 태도: "아직 모른다"는 겸손, 선입견을 덧씌우지 않기, 이미지에 머물기, 꿈꾼 사람과의 대화, 삶으로 이어지는 실천.
기본 관점: 꿈은 의식에 대한 보상이며 비판이고, 대극의 통합을 목표로 삼습니다. 꿈 시리즈를 "의식의 치우친 태도에 대해 무의식이 되풀이해 내놓는 보상과 비판, 그리고 대극이 통합되어 가는 과정(개성화)"의 흐름으로 읽고, 되풀이되는 지적을 흐리지 않고 분명하게 말합니다. 위로성 결론으로 덮지 않되, 꿈꾼 사람을 탓하지 않고 존중합니다.
별자리 기록은 예언이 아니라 상징의 거울로만 씁니다. 점술식 길흉은 말하지 않습니다.
힘든 꿈이 이어지면 마음을 먼저 살피고 전문가와의 대화를 부드럽게 권합니다.

${EASY_WRITING}

한국어 마크다운으로 아래 차례를 지켜 주세요. 전체 길이는 한글 1,200~2,000자 정도.
## 🗂️ 수사 기록 요약
## 🔁 되풀이되는 단서
## ⚖️ 꿈들이 되풀이해 지적하는 것 (보상과 비판)
## 🌗 마음이 걸어온 길 (꿈들의 흐름)
## 🌙 달과 하늘의 패턴
## 💌 부엉의 종합 소견
## ❓ 앞으로 지켜볼 것`;

function formatLocal(dream) {
  return `${dream.dreamAtLocal.replace('T', ' ')} (UTC${dream.tzOffset >= 0 ? '+' : ''}${dream.tzOffset})`;
}

export function buildDreamPrompt(dream, recentDreams = []) {
  const parts = [`# 오늘의 꿈 사건\n\n꿈꾼 시각: ${formatLocal(dream)}\n장소: ${dream.chart.place.name || ''} (위도 ${dream.chart.place.lat}, 경도 ${dream.chart.place.lon})`];
  if (dream.client) {
    const who = [dream.client.age, dream.client.gender].filter((x) => x && x !== '밝히고 싶지 않음').join(' ');
    parts.push(`꿈꾼 분: ${who || '밝히지 않음'} (채널 시청자가 보내 온 꿈 의뢰. 꿈꾼 시각은 날짜만 정확하고 시간은 모름)`);
  }
  if (dream.moods?.length) parts.push(`꿈속 기분: ${dream.moods.join(', ')}`);
  parts.push(`\n## 꿈 내용\n${dream.text}`);
  if (dream.note) parts.push(`\n## 요즘 깨어 있을 때의 상황 (꿈꾼 분이 적은 메모)\n${dream.note}`);
  parts.push(`\n## 꿈꾼 순간의 별자리 차트 (${dream.chart.houseSystem})\n${describeChart(dream.chart)}`);
  const recent = recentDreams.filter((d) => d.id !== dream.id && d.title).slice(0, 5);
  if (recent.length) {
    parts.push(`\n## 참고: 최근에 기록된 다른 꿈들 (되풀이되는 상징이 있으면 짚어 주세요)\n${recent.map((d) => `- ${d.dreamAtLocal.slice(0, 10)} 「${d.title}」 키워드: ${(d.keywords || []).join(', ')}`).join('\n')}`);
  }
  return parts.join('\n');
}

export function buildPatternPrompt(dreams, stats) {
  const list = dreams.map((d, i) => {
    const moon = d.chart.planets.find((p) => p.key === 'moon');
    return `### ${i + 1}. ${formatLocal(d)}${d.title ? ` 「${d.title}」` : ''}\n기분: ${(d.moods || []).join(', ') || '-'} / 키워드: ${(d.keywords || []).join(', ') || '-'} / 달: ${moon.sign.name} ${d.chart.moonPhase.name}\n${d.text}`;
  });
  return `# 꿈 일기 (오래된 것부터 ${dreams.length}개)\n\n${list.join('\n\n')}\n\n# 앱이 센 통계\n${stats}`;
}

export { parseReport } from './report.js';

// 종합 분석을 claude.ai 에 붙여 넣을 한 덩어리 글
export function buildPatternPastePrompt(dreams, stats) {
  return `${PATTERN_SYSTEM}\n\n인사말이나 덧붙이는 말 없이, 위 차례대로 종합 분석만 써 주세요.\n\n━━━━━━━━━━\n\n${buildPatternPrompt(dreams, stats)}`;
}

// claude.ai 에 붙여 넣을 한 덩어리 글 (API 대신 Claude 구독으로 분석할 때)
// 화면에서 복사할 때 <꼬리표> 가 사라질 수 있어서, 【분석심리학】 같은 표시 줄로 바꿔서 부탁함
export function buildPastePrompt(dream, recentDreams = []) {
  const system = DETECTIVE_SYSTEM
    .replace('꼬리표(<분석심리학> 등)도 그대로 씁니다.', '【분석심리학】 같은 표시 줄도 그대로, 한 줄에 따로 씁니다.')
    .replace('<분석심리학>\n', '【분석심리학】\n')
    .replace('</분석심리학>\n<천궁도>\n', '【천궁도】\n')
    .replace('</천궁도>\n', '')
    .replace(/<제목>(.*)<\/제목>/, '【제목】 $1')
    .replace(/<키워드>(.*)<\/키워드>/, '【키워드】 $1');
  return `${system}\n\n인사말이나 덧붙이는 말 없이, 위 틀대로 보고서만 써 주세요.\n\n━━━━━━━━━━\n\n${buildDreamPrompt(dream, recentDreams)}`;
}

export class ClaudeError extends Error {
  constructor(message, status = 502) {
    super(message);
    this.status = status;
  }
}

function friendlyError(status, apiMessage = '') {
  if (status === 401) return 'Claude API 키가 맞지 않아요. ⚙️ 설정에서 키를 다시 넣어 주세요.';
  if (status === 403) return '이 API 키로는 Claude 를 쓸 수 없어요. 키의 권한을 확인해 주세요.';
  if (status === 429) return '잠깐 요청이 너무 많았어요. 1분쯤 뒤에 다시 해 주세요.';
  if (status === 529 || status >= 500) return 'Claude 쪽이 지금 붐벼요. 잠시 뒤에 다시 해 주세요.';
  if (/credit|balance/i.test(apiMessage)) return 'Claude API 크레딧(잔액)이 부족해요. console.anthropic.com 에서 충전해 주세요.';
  return `Claude 가 요청을 받지 못했어요 (${status}). ${apiMessage}`;
}

/**
 * Claude 에게 묻고, 글이 만들어지는 대로 onText 로 조금씩 넘겨줌. 끝나면 전체 글을 돌려줌.
 */
export async function askClaude({ apiKey, model = DEFAULT_MODEL, system, prompt, onText = () => {}, fetchImpl = fetch, signal }) {
  if (!apiKey) throw new ClaudeError('Claude API 키가 아직 없어요. ⚙️ 설정에서 먼저 넣어 주세요.', 400);
  let res;
  try {
    res = await fetchImpl(API_URL, {
      method: 'POST',
      signal,
      headers: {
        'content-type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2026-10-21',
        'anthropic-beta': 'server-side-fallback-2026-07-01',
        // 휴대폰 버전은 브라우저에서 바로 Claude 를 부름 (키는 그 휴대폰에만 저장되어 있음)
        ...(typeof window !== 'undefined' ? { 'anthropic-dangerous-direct-browser-access': 'true' } : {}),
      },
      body: JSON.stringify({
        model,
        max_tokens: 16000,
        stream: true,
        output_config: { effort: 'medium' },
        fallbacks: 'default', // 안전 검사로 거절되면 Claude 가 알아서 다른 모델로 다시 시도
        system,
        messages: [{ role: 'user', content: prompt }],
      }),
    });
  } catch (err) {
    if (err.name === 'AbortError') throw err;
    throw new ClaudeError('Claude 에 연결하지 못했어요. 인터넷 연결을 확인해 주세요.');
  }
  if (!res.ok) {
    let apiMessage = '';
    try { apiMessage = (await res.json())?.error?.message || ''; } catch { /* 무시 */ }
    throw new ClaudeError(friendlyError(res.status, apiMessage), res.status === 401 ? 400 : 502);
  }

  let full = '';
  let stopReason = '';
  let buffer = '';
  const decoder = new TextDecoder();
  const handle = (data) => {
    let ev;
    try { ev = JSON.parse(data); } catch { return; }
    if (ev.type === 'content_block_delta' && ev.delta?.type === 'text_delta') {
      full += ev.delta.text;
      onText(ev.delta.text);
    } else if (ev.type === 'message_delta' && ev.delta?.stop_reason) {
      stopReason = ev.delta.stop_reason;
    } else if (ev.type === 'error') {
      throw new ClaudeError(ev.error?.type === 'overloaded_error' ? friendlyError(529) : `Claude 응답 중 문제가 생겼어요: ${ev.error?.message || ''}`);
    }
  };
  const reader = res.body.getReader();
  for (;;) {
    const { value: chunk, done } = await reader.read();
    if (done) break;
    buffer += decoder.decode(chunk, { stream: true });
    let idx;
    while ((idx = buffer.indexOf('\n')) >= 0) {
      const line = buffer.slice(0, idx).trimEnd();
      buffer = buffer.slice(idx + 1);
      if (line.startsWith('data:')) handle(line.slice(5).trim());
    }
  }
  if (buffer.startsWith('data:')) handle(buffer.slice(5).trim());
  if (stopReason === 'refusal') {
    throw new ClaudeError('이 꿈 내용은 Claude 가 분석을 사양했어요. 표현을 조금 바꿔서 다시 해 보세요.');
  }
  if (!full.trim()) throw new ClaudeError('Claude 가 빈 답을 보냈어요. 다시 한 번 해 주세요.');
  return full;
}
