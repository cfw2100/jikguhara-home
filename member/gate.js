/* 홈페이지 '로그인 먼저' 스위치 (잭 2026-12-16)
   LOGIN_FIRST = true  → 로그인 안 한 사람에겐 소개·가격이 가려지고 로그인/가입 창만 보여요.
                          (회사·사업자 정보, 환불 규정, 개인정보처리방침은 늘 공개)
   LOGIN_FIRST = false → 지금처럼 모두 공개.   ※ 토스 심사가 끝난 뒤에 true 로 바꾸세요. */
(function () {
  var LOGIN_FIRST = false;
  if (!LOGIN_FIRST) return;
  var logged = false;
  try { logged = !!localStorage.getItem("sb-efuaaprzqsbxgphiblex-auth-token"); } catch (e) {}
  if (logged) return;
  var base = location.pathname.replace(/(member\/)?[^/]*$/, "") + "member/account.html";
  var css = document.createElement("style");
  css.textContent = "body.lf>*:not(footer):not(#lfBox):not(script):not(style){display:none!important}" +
    "#lfBox{max-width:520px;margin:12vh auto;padding:32px 24px;text-align:center;font-family:'Malgun Gothic',system-ui,sans-serif;color:#1f2937}" +
    "#lfBox h1{font-size:26px;color:#1a2f5a}#lfBox a{display:block;margin:10px 0;padding:14px;border-radius:10px;font-weight:700;text-decoration:none;background:#12a594;color:#fff}" +
    "#lfBox a.s{background:#fff;color:#1a2f5a;border:2px solid #1a2f5a}";
  document.head.appendChild(css);
  document.addEventListener("DOMContentLoaded", function () {
    document.body.classList.add("lf");
    var box = document.createElement("div"); box.id = "lfBox";
    box.innerHTML = "<h1>직구하라</h1><p>로그인하면 프로그램 소개와 구독 요금을 볼 수 있어요.</p>" +
      "<a href='" + base + "#back=home'>로그인</a><a class='s' href='" + base + "#signup&back=home'>처음이에요 · 회원가입</a>";
    document.body.insertBefore(box, document.body.firstChild);
  });
})();
