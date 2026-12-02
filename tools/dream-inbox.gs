// 꿈꾸는 부엉이 · 꿈 분석 의뢰함
// setup() 한 번 실행 → 폼 문항 만들기 + 응답 시트 연결 + 비밀 열쇠 만들기
// doGet(?key=...) → 숙영님 앱이 받은 의뢰를 JSON으로 가져감 (열쇠가 맞을 때만)

function getForm_() {
  var props = PropertiesService.getScriptProperties();
  var id = props.getProperty('FORM_ID');
  if (id) return FormApp.openById(id);
  var form = FormApp.create('꿈꾸는 부엉이 · 꿈 분석 의뢰');
  props.setProperty('FORM_ID', form.getId());
  return form;
}

function setup() {
  var form = getForm_();
  form.getItems().forEach(function (it) { form.deleteItem(it); });

  form.setTitle('꿈꾸는 부엉이 · 꿈 분석 의뢰');
  form.setDescription(
    '마음에 오래 남은 꿈이 있나요?\n' +
    '부엉 탐정에게 꿈을 들려주세요. 분석심리학의 눈으로 꿈이 건네는 말을 함께 읽어 드립니다.\n\n' +
    '· 보내 주신 꿈 가운데 골라 「꿈꾸는 부엉이」 유튜브 영상으로 소개합니다.\n' +
    '· 이름·직업·장소처럼 누구인지 알 수 있는 내용은 모두 바꾸어 각색합니다.\n' +
    '· 모든 꿈이 영상이 되지는 않으며, 개별 답장은 드리지 못할 수 있어요.'
  );
  form.setCollectEmail(false);
  form.setLimitOneResponsePerUser(false);
  form.setAllowResponseEdits(false);
  form.setShowLinkToRespondAgain(true);
  form.setConfirmationMessage(
    '꿈을 들려주셔서 고맙습니다. 🦉\n부엉 탐정이 소중히 읽겠습니다.\n영상으로 소개되면 「꿈꾸는 부엉이」 채널에서 만나요.'
  );

  form.addSectionHeaderItem().setTitle('당신에 대해').setHelpText('꿈은 꾼 사람의 삶과 함께 읽을 때 뜻이 또렷해집니다.');

  form.addMultipleChoiceItem().setTitle('성별').setRequired(true)
    .setChoiceValues(['여성', '남성']);

  form.addMultipleChoiceItem().setTitle('연령대').setRequired(true)
    .setChoiceValues(['10대', '20대', '30대', '40대', '50대', '60대', '70대 이상']);

  form.addSectionHeaderItem().setTitle('꿈 이야기');

  form.addTextItem().setTitle('꿈에 제목을 붙인다면?')
    .setHelpText('예: 사막 한가운데 워터파크');

  form.addDateItem().setTitle('언제 꾼 꿈인가요?')
    .setHelpText('정확하지 않아도 괜찮아요. 오래된 꿈이라면 대략적인 날짜로.');

  form.addParagraphTextItem().setTitle('꿈 내용을 자세히 들려주세요').setRequired(true)
    .setHelpText('기억나는 장면을 순서대로 적어 주세요. 장소, 등장인물, 색깔, 소리, 말, 몸의 감각까지. 사소해 보이는 것도 중요한 단서가 됩니다.');

  form.addParagraphTextItem().setTitle('꿈속에서, 그리고 깨어났을 때 어떤 느낌이었나요?')
    .setHelpText('무서움, 반가움, 부끄러움, 홀가분함… 가장 강했던 느낌을 적어 주세요.');

  form.addSectionHeaderItem().setTitle('그 즈음의 삶').setHelpText('꿈은 대개 지금의 삶에 대한 이야기입니다.');

  form.addParagraphTextItem().setTitle('이 꿈을 꾸기 전후로 어떤 일이 있었나요?').setRequired(true)
    .setHelpText('꿈꾸기 며칠 전부터의 일, 만난 사람, 마음에 걸렸던 일 등.');

  form.addParagraphTextItem().setTitle('요즘 당신의 삶은 어떤가요?')
    .setHelpText('요즘 가장 큰 고민이나 바람, 관계, 일, 몸과 마음의 상태 등 편하게 적어 주세요.');

  form.addParagraphTextItem().setTitle('꿈에 나온 사람·장소·물건 중 실제로 떠오르는 것이 있나요?')
    .setHelpText('예: 꿈속 집이 어릴 때 살던 집과 닮았다 / 꿈속 여자가 언니를 떠올리게 한다');

  form.addSectionHeaderItem().setTitle('마지막으로');

  form.addTextItem().setTitle('답장을 받을 이메일 (선택)')
    .setHelpText('비워 두셔도 됩니다. 영상 소개 소식이나 짧은 답장이 필요할 때만 씁니다.');

  form.addCheckboxItem().setTitle('각색 사용 동의').setRequired(true)
    .setChoiceValues(['누구인지 알 수 없도록 각색하여, 보낸 꿈을 「꿈꾸는 부엉이」 유튜브 영상·글에 쓰는 것에 동의합니다.']);

  // 응답 시트
  var props = PropertiesService.getScriptProperties();
  if (!props.getProperty('SHEET_ID')) {
    var ss = SpreadsheetApp.create('꿈 분석 의뢰 (응답)');
    form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());
    props.setProperty('SHEET_ID', ss.getId());
  }
  // 비밀 열쇠
  if (!props.getProperty('KEY')) {
    props.setProperty('KEY', Utilities.getUuid().replace(/-/g, ''));
  }
  Logger.log('폼 주소: ' + form.getPublishedUrl());
  Logger.log('짧은 주소: ' + form.shortenFormUrl(form.getPublishedUrl()));
  Logger.log('시트: https://docs.google.com/spreadsheets/d/' + props.getProperty('SHEET_ID'));
  Logger.log('KEY=' + props.getProperty('KEY'));
}

function doGet(e) {
  var key = PropertiesService.getScriptProperties().getProperty('KEY');
  var out;
  if (!e || !e.parameter || !key || e.parameter.key !== key) {
    out = { ok: false, error: 'key' };
  } else {
    var since = Number(e.parameter.since || 0);
    var form = getForm_();
    var list = form.getResponses().filter(function (r) {
      return r.getTimestamp().getTime() > since;
    }).map(function (r) {
      var answers = r.getItemResponses().map(function (ir) {
        var v = ir.getResponse();
        return { q: ir.getItem().getTitle(), a: Array.isArray(v) ? v.join(', ') : String(v) };
      });
      return { id: r.getId(), at: r.getTimestamp().toISOString(), answers: answers };
    });
    out = { ok: true, items: list };
  }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}
