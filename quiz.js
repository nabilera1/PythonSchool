const questions = [
  ["변수 이름으로 쓸 수 있는 것은?", ["2day", "my_score", "my score"], 1, "숫자로 시작하거나 공백을 넣을 수 없습니다. 밑줄은 사용할 수 있습니다.", "chapter003/0002.html"],
  ["195초를 분과 초로 나눌 때 195 % 60의 값은?", ["3", "15", "3.25"], 1, "60을 세 번 빼면 15가 남습니다. 몫 3은 //로 구합니다.", "wait"],
  ["seconds가 180일 때 seconds >= 180의 결과는?", ["True", "False", "오류"], 0, ">=는 같은 값도 포함합니다. >만 쓰면 False입니다.", "wait"],
  ["range(1, 10, 2)의 마지막 값은?", ["10", "8", "9"], 2, "1부터 2씩 증가해 1, 3, 5, 7, 9가 됩니다. 10은 범위 밖입니다.", "loop"],
  ["a = [1, 2, 3]에서 a.pop(0)이 반환하는 값은?", ["1", "0", "[2, 3]"], 0, "0은 첫 위치입니다. 1을 반환하고 a에는 [2, 3]이 남습니다.", "queue"],
  ["a = [2, 3]에 a.append(1)을 실행한 뒤 a는?", ["[1, 2, 3]", "[2, 3, 1]", "[2, 1, 3]"], 1, "append는 리스트 끝에 값을 하나 추가합니다. 자동으로 정렬하지 않습니다.", "queue"],
  ["times = {'월': [2, 4, 6]}에서 len(times['월'])은?", ["1", "12", "3"], 2, "월 키로 꺼낸 리스트에 값이 3개 있습니다. 12는 합입니다.", "average"],
  ["빈 리스트의 평균을 구하기 전에 길이를 확인하는 이유는?", ["0으로 나누는 오류 방지", "자동 정렬", "중복 제거"], 0, "빈 리스트의 길이는 0입니다. 나누기 전에 None 등을 반환해 미측정 상태를 표시합니다.", "average"],
  ["[3, 2, 1]을 왼쪽부터 오름차순 거품 정렬할 때 첫 바퀴 직후는?", ["[1, 2, 3]", "[2, 3, 1]", "[2, 1, 3]"], 2, "3과 2를 바꾼 뒤 3과 1을 바꿉니다. 2와 1은 다음 바퀴에 비교합니다.", "sort"],
  ["실습에 나온 거품 정렬의 평균 시간 복잡도는?", ["O(n)", "O(n²)", "O(n log n)"], 1, "비교 횟수는 (n−1)부터 1까지의 합입니다. n(n−1)/2에서 가장 빠르게 커지는 항은 n²입니다.", "sort"]
];

const get = id => document.getElementById(id);
const action = get("action"), retry = get("retry"), box = get("question");
const progress = document.querySelector("progress");
let round, index, missed;

function start(items) {
  round = items;
  index = 0;
  missed = [];
  retry.hidden = true;
  progress.max = round.length;
  show();
}

function show() {
  progress.value = index;
  get("feedback").textContent = "";
  get("status").textContent = `풀이 ${index} / ${round.length}　·　정답 ${index - missed.length}개`;
  box.replaceChildren();
  const heading = document.createElement("h2");
  heading.tabIndex = -1;
  box.append(heading);
  if (index === round.length) {
    heading.textContent = missed.length ? `${missed.length}문제를 더 연습해 보세요.` : "모두 맞혔어요!";
    retry.hidden = !missed.length;
    retry.onclick = () => start(missed);
    action.textContent = "전체 다시 풀기";
    action.onclick = () => start(questions);
  } else {
    const [prompt, options, correct, why, topic] = round[index];
    heading.textContent = `${index + 1}. ${prompt}`;
    options.forEach((option, i) => {
      const label = document.createElement("label");
      const input = document.createElement("input");
      input.type = "radio";
      input.name = "answer";
      input.value = i;
      label.append(input, option);
      box.append(label);
    });
    action.textContent = "채점하기";
    action.onclick = () => {
      const selected = box.querySelector(":checked");
      const feedback = get("feedback");
      if (!selected) {
        feedback.textContent = "먼저 답을 선택하세요.";
        return;
      }
      const ok = Number(selected.value) === correct;
      if (!ok) missed.push(round[index]);
      box.querySelectorAll("input").forEach(input => input.disabled = true);
      feedback.textContent = (ok ? "정답입니다! " : "정답은 " + options[correct] + "입니다. ") + why + " ";
      const link = document.createElement("a");
      link.href = topic.endsWith(".html") ? topic : "practice.html#" + topic;
      link.textContent = "개념 복습 ↗";
      link.target = "_blank";
      link.rel = "noopener";
      feedback.append(link);
      index++;
      progress.value = index;
      get("status").textContent = `풀이 ${index} / ${round.length}　·　정답 ${index - missed.length}개`;
      action.textContent = index === round.length ? "결과 보기" : "다음 문제";
      action.onclick = show;
    };
  }
  if (document.activeElement !== document.body) heading.focus();
}

start(questions);
