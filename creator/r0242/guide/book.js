'use strict';
const $ = (name) => document.getElementById(name);
const book = window.travelBook;
const archivePhotos = {"atlas.webp":"../../r0140/guide/screens/atlas.webp","box.jpg":"../../r0140/guide/screens/box.jpg","calendar.jpg":"../../r0140/guide/screens/calendar.jpg","clear.png":"../../r0100/guide/screens/clear.png","current-choice.png":"../../r0241/guide/screens/current-choice.png","current-claim.png":"../../r0241/guide/screens/current-claim.png","current-confirm.png":"../../r0241/guide/screens/current-confirm.png","current-family.png":"../../r0241/guide/screens/current-family.png","current-first-box.png":"../../r0241/guide/screens/current-first-box.png","current-first-seat.png":"../../r0241/guide/screens/current-first-seat.png","current-first-sign.png":"../../r0241/guide/screens/current-first-sign.png","current-game-shop.png":"../../r0241/guide/screens/current-game-shop.png","current-park.png":"../../r0241/guide/screens/current-park.png","current-postal-look.png":"../../r0241/guide/screens/current-postal-look.png","current-postal.png":"../../r0241/guide/screens/current-postal.png","current-reveal.png":"../../r0241/guide/screens/current-reveal.png","current-sign.png":"../../r0241/guide/screens/current-sign.png","current-sign7.png":"../../r0241/guide/screens/current-sign7.png","current-street-open.png":"../../r0241/guide/screens/current-street-open.png","current-street-pull.png":"../../r0241/guide/screens/current-street-pull.png","current-street.png":"../../r0241/guide/screens/current-street.png","current-ten.png":"../../r0241/guide/screens/current-ten.png","current-wardrobe.png":"../../r0241/guide/screens/current-wardrobe.png","current-workshop.png":"../../r0241/guide/screens/current-workshop.png","decoration.jpg":"../../r0100/guide/screens/decoration.jpg","event.jpg":"../../r0140/guide/screens/event.jpg","feature-1.jpg":"../../r0180/guide/screens/feature-1.jpg","feature-2.jpg":"../../r0180/guide/screens/feature-2.jpg","feature-3.jpg":"../../r0180/guide/screens/feature-3.jpg","feature-4.jpg":"../../r0180/guide/screens/feature-4.jpg","feature-5.jpg":"../../r0180/guide/screens/feature-5.jpg","feature-6.jpg":"../../r0180/guide/screens/feature-6.jpg","feature-7.jpg":"../../r0180/guide/screens/feature-7.jpg","feature-8.jpg":"../../r0180/guide/screens/feature-8.jpg","festival.png":"../../r0100/guide/screens/festival.png","first-020-01-start.png":"../../r024r1/guide/screens/first-020-01-start.png","first-020-02-hammer.png":"../../r024r1/guide/screens/first-020-02-hammer.png","first-020-03-refill.png":"../../r024r1/guide/screens/first-020-03-refill.png","first-020-06-feed.png":"../../r024r1/guide/screens/first-020-06-feed.png","first-020-result-1.png":"../../r024r1/guide/screens/first-020-result-1.png","first-020-second-round.png":"../../r024r1/guide/screens/first-020-second-round.png","first-020-skill-4.png":"../../r024r1/guide/screens/first-020-skill-4.png","first-020-skill-6.png":"../../r024r1/guide/screens/first-020-skill-6.png","first-020-skill-9.png":"../../r024r1/guide/screens/first-020-skill-9.png","first-claim.jpg":"../../r024r1/guide/screens/first-claim.jpg","first-dots.jpg":"../../r024r1/guide/screens/first-dots.jpg","first-hammer.jpg":"../../r024r1/guide/screens/first-hammer.jpg","first-meal.jpg":"../../r024r1/guide/screens/first-meal.jpg","first-open.jpg":"../../r024r1/guide/screens/first-open.jpg","first-stage.jpg":"../../r024r1/guide/screens/first-stage.jpg","first-start.jpg":"../../r024r1/guide/screens/first-start.jpg","forge.jpg":"../../r0140/guide/screens/forge.jpg","full.png":"../../r0100/guide/screens/full.png","gift-book.jpg":"../../r024r1/guide/screens/gift-book.jpg","gift-fly.jpg":"../../r024r1/guide/screens/gift-fly.jpg","gift-open.jpg":"../../r024r1/guide/screens/gift-open.jpg","gift-pass.jpg":"../../r0140/guide/screens/gift-pass.jpg","gift-sign.jpg":"../../r024r1/guide/screens/gift-sign.jpg","home-book.jpg":"../../r024r1/guide/screens/home-book.jpg","home-events.jpg":"../../r024r1/guide/screens/home-events.jpg","home-main.jpg":"../../r024r1/guide/screens/home-main.jpg","home-pet.jpg":"../../r024r1/guide/screens/home-pet.jpg","home-play.jpg":"../../r024r1/guide/screens/home-play.jpg","home-store.jpg":"../../r024r1/guide/screens/home-store.jpg","hub.jpg":"../../r0100/guide/screens/hub.jpg","invite.jpg":"../../r0100/guide/screens/invite.jpg","journey-1.jpg":"../../r024r1/guide/screens/journey-1.jpg","journey-10.jpg":"../../r024r1/guide/screens/journey-10.jpg","journey-11.jpg":"../../r024r1/guide/screens/journey-11.jpg","journey-12.jpg":"../../r024r1/guide/screens/journey-12.jpg","journey-13.jpg":"../../r024r1/guide/screens/journey-13.jpg","journey-14.jpg":"../../r024r1/guide/screens/journey-14.jpg","journey-15.jpg":"../../r024r1/guide/screens/journey-15.jpg","journey-16.jpg":"../../r024r1/guide/screens/journey-16.jpg","journey-2.jpg":"../../r024r1/guide/screens/journey-2.jpg","journey-3.jpg":"../../r024r1/guide/screens/journey-3.jpg","journey-4.jpg":"../../r024r1/guide/screens/journey-4.jpg","journey-5.jpg":"../../r024r1/guide/screens/journey-5.jpg","journey-6.jpg":"../../r024r1/guide/screens/journey-6.jpg","journey-7.jpg":"../../r024r1/guide/screens/journey-7.jpg","journey-8.jpg":"../../r024r1/guide/screens/journey-8.jpg","journey-9.jpg":"../../r024r1/guide/screens/journey-9.jpg","landing-1.jpg":"../../r0180/guide/screens/landing-1.jpg","landing-2.jpg":"../../r0180/guide/screens/landing-2.jpg","landing-3.jpg":"../../r0180/guide/screens/landing-3.jpg","landing-4.jpg":"../../r0180/guide/screens/landing-4.jpg","landing-5.jpg":"../../r0180/guide/screens/landing-5.jpg","landing-6.jpg":"../../r0180/guide/screens/landing-6.jpg","landing-7.jpg":"../../r0180/guide/screens/landing-7.jpg","landing-8.jpg":"../../r0180/guide/screens/landing-8.jpg","letter.jpg":"../../r0100/guide/screens/letter.jpg","map.jpg":"../../r0100/guide/screens/map.jpg","missing.jpg":"../../r0100/guide/screens/missing.jpg","new.jpg":"../../r0140/guide/screens/new.jpg","pace-1.jpg":"../../r024r1/guide/screens/pace-1.jpg","pace-10.jpg":"../../r024r1/guide/screens/pace-10.jpg","pace-12.jpg":"../../r024r1/guide/screens/pace-12.jpg","pace-14.jpg":"../../r024r1/guide/screens/pace-14.jpg","pace-16.jpg":"../../r024r1/guide/screens/pace-16.jpg","pace-18.jpg":"../../r024r1/guide/screens/pace-18.jpg","pace-20.jpg":"../../r024r1/guide/screens/pace-20.jpg","pace-22.jpg":"../../r024r1/guide/screens/pace-22.jpg","pace-24.jpg":"../../r024r1/guide/screens/pace-24.jpg","pace-27.jpg":"../../r024r1/guide/screens/pace-27.jpg","pace-3.jpg":"../../r024r1/guide/screens/pace-3.jpg","pace-30.jpg":"../../r024r1/guide/screens/pace-30.jpg","pace-33.jpg":"../../r024r1/guide/screens/pace-33.jpg","pace-35.jpg":"../../r024r1/guide/screens/pace-35.jpg","pace-36.jpg":"../../r024r1/guide/screens/pace-36.jpg","pace-39.jpg":"../../r024r1/guide/screens/pace-39.jpg","pace-42.jpg":"../../r024r1/guide/screens/pace-42.jpg","pace-45.jpg":"../../r024r1/guide/screens/pace-45.jpg","pace-48.jpg":"../../r024r1/guide/screens/pace-48.jpg","pace-5.jpg":"../../r024r1/guide/screens/pace-5.jpg","pace-51.jpg":"../../r024r1/guide/screens/pace-51.jpg","pace-54.jpg":"../../r024r1/guide/screens/pace-54.jpg","pace-57.jpg":"../../r024r1/guide/screens/pace-57.jpg","pace-60.jpg":"../../r024r1/guide/screens/pace-60.jpg","pace-64.jpg":"../../r024r1/guide/screens/pace-64.jpg","pace-68.jpg":"../../r024r1/guide/screens/pace-68.jpg","pace-72.jpg":"../../r024r1/guide/screens/pace-72.jpg","pace-76.jpg":"../../r024r1/guide/screens/pace-76.jpg","pace-8.jpg":"../../r024r1/guide/screens/pace-8.jpg","pace-80.jpg":"../../r024r1/guide/screens/pace-80.jpg","pass.jpg":"../../r0140/guide/screens/pass.jpg","placed.jpg":"../../r0100/guide/screens/placed.jpg","play-board.jpg":"../../r0140/guide/screens/play-board.jpg","play-clear.jpg":"../../r0140/guide/screens/play-clear.jpg","play-pause.jpg":"../../r0140/guide/screens/play-pause.jpg","play-retry.jpg":"../../r0140/guide/screens/play-retry.jpg","play-stock.jpg":"../../r024r1/guide/screens/play-stock.jpg","play-tool.jpg":"../../r0140/guide/screens/play-tool.jpg","plaza.jpg":"../../r0100/guide/screens/plaza.jpg","records.png":"../../r0100/guide/screens/records.png","revealed.jpg":"../../r0100/guide/screens/revealed.jpg","rewards.png":"../../r0100/guide/screens/rewards.png","soda.jpg":"../../r0140/guide/screens/soda.jpg","street-box.jpg":"../../r0100/guide/screens/street-box.jpg","street-confirm.jpg":"../../r0100/guide/screens/street-confirm.jpg","street-event.jpg":"../../r0100/guide/screens/street-event.jpg","street-forge.jpg":"../../r0100/guide/screens/street-forge.jpg","street-gallery.jpg":"../../r0100/guide/screens/street-gallery.jpg","street-guide.jpg":"../../r0100/guide/screens/street-guide.jpg","street-map.jpg":"../../r0100/guide/screens/street-map.jpg","street-night.jpg":"../../r0100/guide/screens/street-night.jpg","street-pass.jpg":"../../r0100/guide/screens/street-pass.jpg","street-post.jpg":"../../r0100/guide/screens/street-post.jpg","street-prize.jpg":"../../r0100/guide/screens/street-prize.jpg","street-rank.jpg":"../../r0100/guide/screens/street-rank.jpg","street-snow.jpg":"../../r0100/guide/screens/street-snow.jpg","street-square.jpg":"../../r0100/guide/screens/street-square.jpg","street-swing.jpg":"../../r0100/guide/screens/street-swing.jpg","street-wishes.jpg":"../../r0100/guide/screens/street-wishes.jpg","wishes.jpg":"../../r024r1/guide/screens/wishes.jpg"};
const show = (id, selected) => {
  [...$(id).children].forEach((button, index) =>
    button.setAttribute('aria-pressed', String(index === selected)),
  );
};
function menu(id, items, choose) {
  const root = $(id);
  root.replaceChildren();
  for (const [i, name] of items.entries()) {
    const b = document.createElement('button');
    b.type = 'button';
    b.innerHTML = name;
    b.addEventListener('click', () => {
      show(id, i);
      choose(i);
    });
    root.append(b);
  }
}
const cinema = $('cinema'),
  player = cinema.querySelector('video');
const reels = {
  reel: ['八位伙伴的十六站旅行，列车、雪橇、云端驾驶和星环上的真实游戏画面', false],
  fieldReel: ['首关目标、挥锤、暂停、补货、收集、过关结算、换锤与返回', false],
  deliveryReel: ['往期签到语音和开盒选段，本版入口见图解', true],
  firstReel: ['往期第 1 关语音示范，当前关卡以图解为准', true],
  controlsReel: ['往期首页和引导语音实录，当前入口见图解', true],
};
for (const [id, [label, audible]] of Object.entries(reels))
  $(id).addEventListener('click', (e) => {
    if (!cinema.showModal || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    cinema.querySelector('a').href = e.currentTarget.href;
    player.setAttribute('aria-label', label);
    player.muted = !audible;
    cinema.showModal();
    const clip = id==='reel' && $('journey').open ? book.chapters[$('choosePage').selectedIndex]?.at : 0;
    player.onloadedmetadata = clip ? () => {
      if (player.duration > clip + .1) player.currentTime = clip+.08;
    } : null;
    player.src = e.currentTarget.href;
    player.play().catch(() => {
      /* Native controls handle a blocked autoplay. */
    });
  });
cinema.querySelector('button').onclick = () => cinema.close();
cinema.onclick = (e) => {
  if (e.target === cinema) cinema.close();
};
cinema.onclose = () => {
  player.pause();
  player.onloadedmetadata=null;
  player.removeAttribute('src');
  player.load();
};
const dialog = $('viewer');
dialog.querySelector('button').onclick = () => dialog.close();
dialog.onclick = (e) => {
  if (e.target === dialog) dialog.close();
};
function photograph(id, shots, label, start = 0) {
  const target = $(id);
  const screen = document.createElement('button');
  screen.className = 'screen';
  target.replaceChildren(screen);
  const other = document.createElement('div');
  other.className = 'switch';
  function photo(k) {
    const [filename, caption] = shots[k];
    const description = filename === 'atlas.webp' ? '第 5 章 · 麦香风车的旅行小径' : label;
    const img = new Image();
    img.alt = description + '的游戏画面' + (caption ? '，' + caption : '');
    // Never let a late error from a previous selection replace a new photo.
    const src = archivePhotos?.[filename] || './screens/' + filename;
    let retry = true;
    img.onerror = () => {
      if (!screen.contains(img)) return;
      if (!retry) {
        screen.textContent = '图片暂时没加载好，点此重试';
        return;
      }
      retry = false;
      setTimeout(() => {
        if (screen.contains(img)) img.src = src + '?retry=1';
      }, 350);
    };
    img.src = src;
    screen.setAttribute('aria-label', '放大' + img.alt);
    screen.classList.toggle(
      'tall',
      (filename.startsWith('first-020-') || filename.endsWith('.jpg') || filename.endsWith('.webp')) &&
        id !== 'diary' &&
        !['decoration.jpg', 'placed.jpg', 'revealed.jpg', 'letter.jpg', 'invite.jpg', 'missing.jpg'].includes(
          filename,
        ),
    );
    screen.replaceChildren(img);
    screen.onclick = () => {
      if (!img.naturalWidth) return photo(k);
      const large = dialog.querySelector('img');
      large.alt = img.alt;
      large.src = img.src;
      dialog.showModal();
    };
    [...other.children].forEach((el, i) => el.setAttribute('aria-pressed', String(k === i)));
  }
  if (shots.length > 1) {
    shots.forEach((s, i) => {
      const b = document.createElement('button');
      b.textContent = s[1];
      b.onclick = () => photo(i);
      other.append(b);
    });
    target.append(other);
  }
  photo(start);
}
const steps = [
  ['开始闯关', '先看按钮上方能领什么。点「开始闯关」，找三种玩具各 3 只。', 'first-020-01-start.png'],
  ['挥锤补货', '玩具先站着等你，点独角兽挥锤。找不到目标时，点右下角的礼盒补货。', [['first-020-02-hammer.png', '挥锤'], ['first-020-03-refill.png', '补货']]],
  [
    '照顾伙伴',
    '首胜点「接伙伴回家」。到「伙伴」喂一次，第 2 关独角兽多带 1 锤。重试保留，第 3 关恢复正常。',
    [['first-020-result-1.png', '首胜'], ['first-020-06-feed.png', '喂食'], ['first-020-second-round.png', '助战']],
  ],
  [
    '认识技能',
    '前 3 关先练准头。第 4 关破盾后再敲，第 6 关收冰雪玩具能减速，第 9 关看蓝圈预判落点。',
    [['first-020-skill-4.png', '金盾'], ['first-020-skill-6.png', '冰冻'], ['first-020-skill-9.png', '闪身']],
  ],
  ['签到领券', '过第 14 关，在首页右上角签到领券。等商城开放再用。', 'current-first-sign.png'],
  ['打开盲盒', '过第 16 关，按首页提示进商城。选好系列后用券开一盒，再点「去展柜点亮」。', [['current-first-box.png','选系列'], ['current-reveal.png','揭晓'], ['current-first-seat.png','亮灯']]],
  [
    '看懂红点',
    '前 8 关底栏不亮红点。第 9 到 41 关最多提醒一项，之后最多两项。点开新伙伴或收藏的详情，就能消除对应的未读标记。',
    'first-dots.jpg',
  ],
];
stepMenu('steps', steps, (i) => {
  const [label, , shots] = steps[i];
  photograph('stepImage', Array.isArray(shots) ? shots : [[shots]], label);
}, 0);
const stretches = [[1,8],[9,16],[17,30],[31,42],[43,60],[61,80]];
const range = $('range');
for (const [low, high] of stretches) range.add(new Option('第 ' + low + ' – ' + high + ' 关',String(high)));
function showStretch() {
  const [low, high] = stretches[range.selectedIndex];
  const rows = book.unlocks.filter(q=>q.at>=low && q.at<=high);
  const display = i => {
    const row=rows[i];
    $('unlockHint').textContent='通过第 '+row.at+' 关后，'+row.tip+'。';
    photograph('unlockImage',[['pace-'+row.at+'.jpg']],row.title);
  };
  stepMenu('unlockList',rows.map(row=>[row.title,'',row.at]),display,0);
}
range.onchange=showStretch;
showStretch();
const routes = [
  ['商城', '过第 16 关可开盲盒、看特别收藏。第 27 关开放工坊，第 76 关后可逛玩具街。', 'home-store.jpg'],
  ['伙伴', '第一次只要喂一份点心。接着学小憩、泡泡浴和接球。第 18 关后可以训练，第 22 关后有等级礼。', 'home-pet.jpg'],
  ['乐园', '第 8 关后召集、走近再抱抱。第 12 关后可以抛球，第 20 关可玩滑梯和摩天轮，第 22 关开放试衣间。', 'home-play.jpg'],
  [
    '闯关',
    '点闯关回到选关页。第 14 关可签到，第 24 关下拉活动签查看任务，第 42 关可参加每周挑战。',
    'current-game-shop.png',
  ],
  ['展馆', '第 3 关后，点玩具可以旋转查看。第 16 关后有特别收藏，第 68 关后能揭晓旅行隐藏款。', 'home-book.jpg'],
];
const destination = (i) => photograph('routeImage', [[routes[i][2]]], routes[i][0]);
stepMenu('routes', routes, destination, 2);
const parcels = [
  ['签到领券', '点「领取今日礼物」。第一天会收到一张盲盒券和通行证经验。', 'current-sign.png'],
  ['确认到账', '看顶部的券数。今天的小窗也会点亮，领满七次可拿到整片窗景。', 'current-claim.png'],
  ['选系列', '汽水和邮局各有八款。开一盒或十盒都优先用券，确认前看清券数和金币。', 'current-postal.png'],
  ['拆开邮包', '十连开会显示本次全部结果。每盒送一枚印花，重复款另得两颗星晶。', 'current-postal-look.png'],
  ['一次领多份', '活动里的星愿通行证可以一键领取已达标的各档奖励，同类物品会合并。', 'gift-pass.jpg'],
];
const parcelView = (i) => photograph('parcelImage', [[parcels[i][2]]], parcels[i][0]);
function stepMenu(id, rows, render, initial) {
  menu(
    id,
    rows.map(
      ([title, body, at], i) =>
        '<span class="num">' +
        (Number.isInteger(at) ? at : i + 1) +
        '</span><span><strong>' +
        title +
        '</strong><small>' +
        body +
        '</small></span>',
    ),
    render,
  );
  show(id, initial);
  render(initial);
}
stepMenu('parcels', parcels, parcelView, 2);
const roundViews = [
  ['拿起锤子', '第 1 关不限时。先找独角兽，点中它再观察上方的数量。右上角可以暂停。', 'first-020-02-hammer.png'],
  [
    '中途休息',
    '点音量图标切换音效。在这里可以看还需收集几只、剩余锤数和助战能力。点继续或右上角的叉回到原来的动作。',
    'play-pause.jpg',
  ],
  ['点礼盒补货', '盘面最多容纳十只玩具。礼盒上的数字是库存，目标没出现时别忘了开箱。', 'first-020-03-refill.png'],
  ['再试一次', '锤子用完或倒计时结束时，看清差哪几只再重试。之前敲碎的玩具已经记入图鉴。', 'play-retry.jpg'],
  [
    '拿到星章',
    '通关得一枚，至少剩 5 锤、打出 3 连击各得一枚。点奖励图标看用途，再点下方绿色按钮继续。',
    'first-020-result-1.png',
  ],
  [
    '换一把锤子',
    '第 27 关后，点关内金币栏的加号，购买或装备已有的锤子。本局换色，强化过的能力从下一局开始生效。',
    'play-tool.jpg',
  ],
];
const roundView = (i) => photograph('roundImage', [[roundViews[i][2]]], roundViews[i][0]);
stepMenu('rounds', roundViews, roundView, 4);

const trip = [
  [
    '找出它的心愿',
    '在商城打开「特别收藏」，切到「隐藏」，点独角兽。除了入住，它想去星灯湖畔，那里第 7、8 关的星章可以合计。',
    'missing.jpg',
  ],
  [
    '约上桃桃猪',
    '轻点「去旅行」，邮册已经选好了目的地和独角兽。再点桃桃猪，两位朋友就能一起出发。',
    'invite.jpg',
  ],
  [
    '收一张合照',
    '短途旅行 9 秒寄来明信片，21 秒回家。合照记住出发时的衣服，同行的朋友会带回两样当地礼物。',
    'letter.jpg',
  ],
  [
    '揭晓「逐星使者」',
    '入住、旅行、星章三个条件全亮了。回到收藏册揭晓隐藏款，拖动可以旋转它，轻点能和它打招呼。',
    'revealed.jpg',
  ],
  [
    '收藏一段旅行',
    '选择「给它穿上」。照片留着它出发时的模样。原来就有客厅的玩家还可以摆放纪念品。',
    'placed.jpg',
  ],
];
const scene = (i) => photograph('diary', [[trip[i][2]]], trip[i][0]);
menu(
  'scenes',
  trip.map(
    ([title, body, at], i) =>
      '<span class="num">' +
      (i + 1) +
      '</span><span><strong>' +
      title +
      '</strong><small>' +
      body +
      '</small></span>',
  ),
  scene,
);
show('scenes', 0);
scene(0);
// The guide is read-only. Its data comes from the same rules as a round.
const chapterChoice=$('atlasPick');
let challenge=0;
book.chapters.forEach((chapter,i)=>{
  const option=document.createElement('option');
  option.textContent='第 '+(i+1)+' 章 · '+chapter.name;
  option.value=String(i);chapterChoice.add(option);
});
function openChapter(i){
 const chapter=book.chapters[i];
 if(!chapter)return;
 chapterChoice.selectedIndex=i;
 const title = '第 ' + (i+1) + ' 章 · ' + chapter.name;
 if ($('atlasPhoto').dataset.chapter !== String(i)) {
   $('atlasPhoto').dataset.chapter = String(i);
   photograph('atlasPhoto', [['journey-' + (i+1) + '.jpg', '本章首页'], ['atlas.webp', '地图示例']], title);
   $('chapterCaption').textContent = title + ' · 第 ' + chapter.first + ' 关';
 }
 $('atlasPrev').disabled=i===0;
 $('atlasNext').disabled=i===book.chapters.length-1;
 const gate=i?'过第 '+(chapter.first-1)+' 关开启':'初始开放';
 const first=chapter.rows[0][challenge+2];
 $('atlasTip').textContent=gate+'。'+(chapter.glaze?chapter.glaze+' 登场。':'')+'第 '+chapter.first+' 关，'+first.tip+'。';
 const skillNames=['金盾','冰冻','闪身'];
 $('atlasRows').replaceChildren(...chapter.rows.map(([ids,count,...variants],j)=>{
    const row=document.createElement('tr'), { hits, seconds, skills }=variants[challenge];
    const effects=skills.flatMap((n,index)=>n?[skillNames[index]+' ×'+n]:[]);
    const note=effects.length ? effects.join('，') : '全是普通玩具';
    [chapter.first+j,ids.map(id=>book.names[id]).join('、'),count,hits,seconds?seconds+' 秒':'不限'].forEach((text,k)=>{
      const cell=document.createElement(k?'td':'th');
      if(!k)cell.scope='row';
      cell.textContent=text;
      if(k===1){
        const detail=document.createElement('small');
        detail.textContent=note;
        cell.append(detail);
      }
      row.append(cell);
    });
    return row;
 }));
 $('atlasLoot').replaceChildren(...chapter.goals.flatMap((goal,k)=>{
    const dt=document.createElement('dt'),dd=document.createElement('dd');
    dt.textContent=goal+' 星 · '+book.boxes[k][0];dd.textContent=book.boxes[k][1];
    return [dt,dd];
 }));
}
chapterChoice.onchange=()=>openChapter(chapterChoice.selectedIndex);
$('atlasPrev').onclick=()=>openChapter(chapterChoice.selectedIndex-1);
$('atlasNext').onclick=()=>openChapter(chapterChoice.selectedIndex+1);
menu('atlasMode',['新号普通','老号普通','精英关'],k=>{challenge=k;openChapter(chapterChoice.selectedIndex);});
show('atlasMode',0);
openChapter(4);

const systems = [
  [
    '玩具屋',
    '第 8 关后 · 乐园 → 更多',
    '陪它在乐园玩一会儿',
    '用摇杆走到伙伴身旁，抱它去坐摩天轮。通过第 22 关，打开「更多 → 试衣间」就能试穿、转身和预览动作。',
    '换上喜欢的造型再拍合照。小夏、朵朵和米洛可以自由切换，试穿不会花金币。',
    '新存档没有客厅。以前已开放客厅的玩家仍可使用家具、布置房间并保留离线生活记录。',
    [
      ['current-park.png', '乐园'],
      ['current-wardrobe.png', '试衣间'],
      ['current-family.png', '合照'],
      ['placed.jpg', '老档客厅'],
      ['street-square.jpg', '广场'],
    ],
  ],
  [
    '玩具图鉴',
    '主界面 → 图鉴 → 特别收藏',
    '一种玩具，几种故事',
    '同种玩具敲碎 3 只就能入住。伙伴养成里可以喂食、洗澡、陪玩、升级技能。亲密度提高后会读到它的新故事。',
    '常规款可以靠敲碎数量或亲密等级解锁。另外有 8 款汽水、8 款旅行隐藏、4 款庆典纪念，获得后能旋转查看 3D 实物。',
    '特别款会点亮对应的展柜。老玩家的客厅陈列和伙伴穿戴仍然保留。',
    [
      ['soda.jpg', '汽水款'],
      ['revealed.jpg', '隐藏款'],
      ['festival.png', '纪念款'],
    ],
  ],
  [
    '锤子工坊',
    '第 27 关后 · 商城 → 锤子工坊',
    '先试挥，再决定升级哪把',
    '莓果红延长接力光圈，空锤才会断连击，海盐蓝延长冰冻减速，葡萄紫在连击后返 1 锤，星空黑在第一次补货时减速。',
    '红锤免费，蓝、紫、黑锤分别花 40、80、120 金币。升级一阶需要 40 金币和 2 星糖，二阶再花 100 金币和 5 星糖。',
    '能力从下一局开始生效。伙伴和锤子各有一个位置，可以一起带上。',
    [
      ['street-swing.jpg', '试锤'],
      ['current-workshop.png', '工坊详情'],
      ['full.png', '彩虹锤光'],
    ],
  ],
  [
    '玩具盲盒',
    '第 16 关后 · 商城 → 系列盲盒',
    '海边汽水屋和星夜邮局',
    '先选系列，一盒用一张券或 60 金币。普通抽取每款概率 12.5%。同系列连续两次重复，下一盒从缺款中等概率抽取。换系列不会清空保底。',
    '重复款给 2 星晶，攒够 6 星晶可自选一件缺款。每开一盒得一枚印花，去印花商店兑换。集齐本系列后就会停止，剩余次数不扣款。',
    '第一次签到就能拿到一张券。没有付费入口。',
    [
      ['current-first-box.png', '汽水'],
      ['current-postal.png', '邮局'],
      ['current-confirm.png', '确认'],
      ['current-ten.png', '揭晓'],
      ['current-choice.png', '兑换'],
    ],
  ],
  [
    '闯关地图',
    '主界面 → 地图',
    '16 章的旅行小径',
    '前 4 章每章 2 关，后 12 章每章 6 关。每关有三枚星章，分别看通关、剩下至少 5 锤、达到 3 连击。这三件事允许分开完成。',
    '前 4 章集齐 2、4、6 星，后 12 章集齐 6、12、18 星，可以依次打开木箱、银箱、金箱。关卡星数和奖励可在「章节总览」里查找。',
    '地图星章永久保留。它与城堡内用于开房间的探索星星分别计算。',
    [
      ['atlas.webp', '路线'],
      ['missing.jpg', '收藏线索'],
    ],
  ],
  [
    '每日任务',
    '第 24 关后 · 首页活动签 → 任务',
    '先看看今天谁想一起玩',
    '三条每日心愿会轮换。照料、敲碎玩具、出门旅行等行动都会在对应任务中累计。完成后点领取，再拿今天的心愿礼。',
    '与「伙伴养成 → 心愿」共用进度和奖励。在同一页切换「成长成就」，还能查看长期目标。',
    '每日心愿按设备当地日期更新。心愿礼和七日签到是两份独立奖励。',
    [
      ['street-wishes.jpg', '今日心愿'],
      ['wishes.jpg', '任务详情'],
      ['street-post.jpg', '心愿邮筒'],
    ],
  ],
  [
    '七日签到',
    '第 14 关后 · 首页 → 签到',
    '漏签也能慢慢集齐',
    '每天手动领一次，每次加 5 通行证经验。中途少来一天，下次从没领过的那格继续。第七次领到两张券，然后开启下一轮。',
    '一轮合计有 3 张盲盒券、70 金币、10 颗星糖、2 颗星晶和 35 经验。',
    '连续到访天数另有用途，会给每日心愿礼增加星糖。',
    [
      ['current-sign.png', '签到'],
      ['current-sign7.png', '第七天'],
      ['street-confirm.jpg', '用券'],
    ],
  ],
  [
    '排行榜',
    '第 72 关后 · 活动中心 → 排行榜',
    '把最满意的一局发给朋友',
    '普通和精英通关后，分别比较积分、连击和关卡进度。各榜保留本机最好的五局。好友比较可容纳 12 位朋友。',
    '点「复制挑战链接」或导出战绩文件。对方确认后就能加入比较，点记录可挑战同一关。分享的只有随机编号、头像和三项最佳成绩。',
    '这是好友之间的离线比较。没有全服名次、服务器核验和排名奖励。',
    [['records.png', '最佳战绩']],
  ],
  [
    '限时活动',
    '第 42 关后 · 活动 → 每周特别关',
    '每周五换一场庆典',
    '带上搭档和锤子，在 75 秒、26 锤内收齐三类目标，每类 4 只。第一次通关领 25 金币和 2 星糖，完成本周加挑战再领 1 张券。',
    '一周过关 3 次，且至少有一局达成加挑战，就能领本期纪念款。返场时已经拥有的款式改发 3 星晶。',
    '活动计入每日通关，主线关卡进度和排行榜单独保留。换周会自动补发达标未领的礼物。',
    [
      ['event.jpg', '本周玩法'],
      ['rewards.png', '三档奖励'],
      ['clear.png', '通关'],
    ],
  ],
  [
    '通行证',
    '第 51 关后 · 活动 → 星愿通行证',
    '给挥锤添一道彩虹',
    '28 天一季，12 阶全部免费。普通通关加 10 经验，精英和活动通关各加 15，签到和当天第一趟准时归来的旅程各加 5。',
    '每 20 点经验升一阶。满阶后在工坊切换彩虹锤光。特效永久保留，再次满阶改发 6 星晶。',
    '换季前忘记领取的已达标奖励会自动补发。没有达到的档位不会补发。',
    [
      ['pass.jpg', '本季'],
      ['full.png', '末阶'],
    ],
  ],
];
function topic(i) {
  const [system, where, title, first, second, note, steps] = systems[i];
  $('detail').innerHTML =
    '<p class="location">' +
    where +
    '</p><h3>' +
    title +
    '</h3><p>' +
    first +
    '</p><p>' +
    second +
    '</p><p class="insight">' +
    note +
    '</p>';
  photograph('sample', steps, system);
}
menu(
  'topics',
  systems.map((s) => s[0]),
  topic,
);
show('topics', 0);
topic(0);
const labels = ['海边汽水屋', '旅行隐藏款', '庆典纪念款', '星夜邮局'];
function series(k) {
  let ids = book.editions[k].map((v, i) => (v ? i : -1)).filter((n) => n >= 0);
  const avatar = (id) => {
    if (k === 3) {
      const paper = book.postalPaper[id];
      return '<span aria-hidden="true" class="doll stamp" style="--envelope:' + paper +
        '"><span>✉</span><small>NO. 0' + (id + 1) + '</small></span>';
    }
    const index = k === 2 ? 16 + ids.indexOf(id) : k * 8 + id;
    return (
      '<span class="doll" aria-hidden="true" style="background-position:' +
      ((index % 4) * 100) / 3 +
      '% ' +
      Math.floor(index / 4) * 25 +
      '%"></span>'
    );
  };
  const names = ids.map(
    (id) => avatar(id) + '<span>' + (k === 1 ? book.names[id] : book.editions[k][id]) + '</span>',
  );
  const choose = (n) => {
    const id = ids[n],
      toy = book.meet[id],
      chapter = book.homeChapter[id];
    const e = book.celebrations.find((item) => item.host === id);
    const condition =
      k === 0 || k === 3
        ? '在「' + labels[k] + '」使用 1 张券或 ' +
          book.boxCost +
          ' 金币。想直接选它，也可以攒够 ' +
          book.exchangeCost +
          ' 颗星晶兑换。'
        : k === 1
          ? '接它回家，带它去一次' +
            book.regions[chapter] +
            '。再从第 ' +
            (chapter * 2 + 1) +
            '、' +
            (chapter * 2 + 2) +
            ' 关合计拿到 4 枚星章，就能在收藏册里揭晓。'
          : '在「' + e.name + '」当周通关 3 次，至少有一局要做到「' + e.goal + '」并通关。';
    $('label').innerHTML =
      avatar(id) +
      '<h3>' +
      book.editions[k][id] +
      '</h3><strong>' +
      toy.name +
      ' · ' +
      labels[k] +
      '</strong><p>' +
      condition +
      '</p><p>' +
      (toy.previousFirst === toy.first
        ? '最早在第 ' + toy.first + ' 关遇见它。'
        : '新号第 ' + toy.first + ' 关初遇，旧版进度第 ' + toy.previousFirst + ' 关就能遇到。') +
      '它喜欢' +
      toy.food +
      '，搭档技能是「' +
      toy.skill +
      '」。</p>';
    if (k === 1) $('editions').children[n].classList.remove('veiled');
  };
  menu('editions', names, choose);
  if (k === 1) [...$('editions').children].forEach((el) => el.classList.add('veiled'));
  show('editions', 0);
  choose(0);
}
menu('sets', labels, series);
show('sets', 0);
series(0);
const plans = [
  ['只打普通关', 24, 0, 0, 0, 0],
  ['带上搭档', 8, 8, 0, 4, 4],
  ['四周庆典', 4, 0, 12, 4, 0],
];
const rows = [
  ['普通通关', 10, 120],
  ['精英通关', 15, 120],
  ['庆典通关', 15, 120],
  ['签到天数', 5, 28],
  ['有旅伴归来的天数', 5, 28],
];
const inputs = rows.map(([name, xp, max], i) => {
  const block = document.createElement('div');
  block.className = 'field';
  block.innerHTML =
    '<label for="n' +
    i +
    '">' +
    name +
    '<small>每' +
    (i > 2 ? '天' : '局') +
    ' +' +
    xp +
    '</small></label>' +
    '<span class="stepper"><button aria-label="减少' +
    name +
    '">−</button><input id="n' +
    i +
    '" type="number" inputmode="numeric" min="0" max="' +
    max +
    '" step="1" value="0"><button aria-label="增加' +
    name +
    '">+</button></span>';
  $('controls').append(block);
  const input = $('n' + i);
  const change = (by = 0) => {
    input.value = bound(input, by);
    compute();
  };
  input.oninput = () => compute();
  input.onchange = () => change();
  block.querySelectorAll('button').forEach((b, n) => (b.onclick = () => change(n ? 1 : -1)));
  return input;
});
function bound(el, by = 0) {
  return Math.max(0, Math.min(+el.max, Math.floor(Number(el.value) || 0) + by));
}
function compute() {
  const v = inputs.map((el) => bound(el)),
    [normal, hard, fest, days] = v;
  show(
    'plans',
    plans.findIndex((item) => item.slice(1).every((x, i) => x === v[i])),
  );
  const max = book.tierSize * book.pass.length,
    earned = v.reduce((s, n, i) => s + n * rows[i][1], 0),
    xp = Math.min(earned, max);
  const tier = Math.floor(xp / book.tierSize);
  const prize = book.levelsOfPass.slice(0, tier);
  for (let i = 0; i < days; i++) prize.push(book.calendar[i % 7]);
  const total = (key) => prize.reduce((v, r) => v + (r[key] || 0), 0);
  $('result').textContent = xp + ' / ' + max + ' 经验，' + (tier ? '达到第 ' + tier + ' 阶' : '还未升阶');
  $('shortfall').textContent =
    xp === max
      ? '本季已满阶，可以领取彩虹锤光。'
      : '还差 ' +
        (max - xp) +
        ' 经验。再过 ' +
        Math.ceil((max - xp) / 10) +
        ' 局普通关，或 ' +
        Math.ceil((max - xp) / 15) +
        ' 局精英或庆典关。';
  $('earn').innerHTML = [
    ['金币', (normal + fest) * 40 + hard * 60 + total('coins')],
    ['星糖', (normal + fest) * 2 + hard * 4 + total('sugar')],
    ['盲盒券', total('ticket')],
    ['星晶', total('gem')],
  ]
    .map(([label, value]) => '<div><dt>' + label + '</dt><dd>' + value + '</dd></div>')
    .join('');
}
function setPlan(i) {
  plans[i].slice(1).forEach((v, k) => (inputs[k].value = v));
  compute();
}
menu(
  'plans',
  plans.map((p) => p[0]),
  setPlan,
);
setPlan(2);
function gifts(title, unit, list) {
  return (
    '<h3>' +
    title +
    '</h3><ol>' +
    list.map((gift, i) => '<li><span>' + (i + 1) + unit + '</span> ' + gift + '</li>').join('') +
    '</ol>'
  );
}
$('prizes').innerHTML = gifts('免费通行证', ' 阶', book.pass) + gifts('签到一轮', ' 天', book.signup);

// The cropped map and the touch targets use the same 750-unit design
// width as the live plaza. Photos come from the actual mobile build.
const itinerary = [
  [
    '心愿邮筒',
    -251,
    -101,
    '取一张免费券',
    '点「今日签到」，第一天就有一张盲盒券。领到后去旁边的盲盒柜台，用券开一盒。',
    '点红色邮筒翻看今天的心愿。前三封信都领完，再拆今天的心愿礼。',
    [
      ['street-post.jpg', '邮筒'],
      ['street-wishes.jpg', '心愿'],
    ],
  ],
  [
    '系列盲盒',
    -126,
    339,
    '拉下摇柄',
    '轻点礼盒柜台。用券开一盒汽水玩具，或点「选系列 · 十连」换到邮局。',
    '单开时看角色拉下摇柄，礼盒会从柜台弹出。两套系列的进度各自保存。',
    [
      ['current-street.png', '柜台'],
      ['current-street-pull.png', '拉柄'],
      ['current-street-open.png', '开盒'],
    ],
  ],
  [
    '锤子工坊',
    126,
    339,
    '听一声清脆的锤响',
    '挑个颜色，点铁砧试挥。空手时可以看到手握住锤柄，抱着玩具时双手仍会托住它。',
    '试锤免费。解锁或升级前能看到价格和效果，装备后下一局生效。',
    [
      ['street-forge.jpg', '工坊'],
      ['street-swing.jpg', '试锤'],
      ['street-night.jpg', '雨夜'],
    ],
  ],
  [
    '冒险地图车',
    246,
    107,
    '摊开地图',
    '点地图车挑一关，或点「开始闯关」接着上次的进度玩。',
    '同一章积满 4 星，回车前领 1 张盲盒券和 2 颗星糖。',
    [
      ['street-map.jpg', '地图车'],
      ['atlas.webp', '选关'],
    ],
  ],
  [
    '星愿售票亭',
    246,
    -215,
    '领取本季礼物',
    '签到、闯关和每天的第一趟准时旅行都能积攒经验。每满 20 点就能来领一份礼物。',
    '全部 12 阶都免费。上期达标却忘记领取的奖励会自动补发。',
    [
      ['street-pass.jpg', '售票亭'],
      ['pass.jpg', '奖励'],
    ],
  ],
  [
    '玩具收藏车',
    104,
    -346,
    '看一看橱窗里的新面孔',
    '最近开出的汽水款会先摆在车上。点车或用箭头换一件，拖动旋转，点展品名查看详情。',
    '伙伴入住、去过喜欢的地方、对应章节攒够 4 星，就能在这里领旅行款。',
    [
      ['street-gallery.jpg', '收藏车'],
      ['street-snow.jpg', '雪夜'],
      ['revealed.jpg', '隐藏款'],
    ],
  ],
  [
    '冠军领奖台',
    -135,
    -346,
    '刷新个人纪录',
    '点奖杯，看看积分、连击和闯关榜上的最佳成绩。也可以从这里再战一局。',
    '导出战绩，朋友确认导入后就能一起比较。榜单保存在各自的浏览器里。',
    [
      ['street-rank.jpg', '领奖台'],
      ['records.png', '战绩'],
    ],
  ],
  [
    '庆典木马',
    -245,
    152,
    '赶上本周的庆典',
    '走到旋转木马旁查看主题，带上伙伴和喜欢的锤子，开始限时挑战。',
    '每周五换主题。过关三次，至少一次完成加挑战，就能领本期纪念款。',
    [
      ['street-event.jpg', '木马'],
      ['event.jpg', '挑战'],
    ],
  ],
];
let stopIndex = 0;
function stopAt(index) {
  stopIndex = (index + itinerary.length) % itinerary.length;
  const [place, , , title, body, note, images] = itinerary[stopIndex];
  show('pins', stopIndex);
  $('step').textContent = stopIndex + 1 + ' / ' + itinerary.length;
  $('counter').innerHTML =
    '<p class="location">' + place + '</p><h3>' + title + '</h3><p>' + body + '</p><p>' + note + '</p>';
  photograph('kiosk', images, place);
}
for (const [i, [name, x, y]] of itinerary.entries()) {
  const pin = document.createElement('button');
  pin.type = 'button';
  pin.title = name;
  pin.setAttribute('aria-label', name);
  pin.style.left = 50 + (x * 100) / 750 + '%';
  pin.style.top = 50 - (y * 100) / 952 + '%';
  pin.onclick = () => stopAt(i);
  $('pins').append(pin);
}
$('before').onclick = () => stopAt(stopIndex - 1);
$('after').onclick = () => stopAt(stopIndex + 1);
stopAt(0);

// Full-screen preview in the help book only. There is no access to the
// player's profile, so an unopened chapter can also be previewed safely.
{
  const album = $('journey'),
    page = $('choosePage'),
    frame = $('leaf'),
    retry = $('again');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  book.chapters.forEach(({ name }, i) => page.add(new Option('第 ' + (i + 1) + ' 章 · ' + name, String(i))));
  let n = 0,
    start,
    previous = '',
    request = 0;
  const showPage = (k, reload = false) => {
    const scene = book.chapters[k];
    if (!scene) return;
    const dir = Math.sign(k - n);
    n = k;
    const current = ++request;
    page.selectedIndex = n;
    const game=new URL(document.querySelector('header > a.action').href);
    game.searchParams.set('preview',String(scene.first));
    $('tryScene').href=game.href;
    $('tryScene').setAttribute('aria-label','去'+scene.name+'和玩具互动');
    $('watchReel').setAttribute('aria-label','从'+scene.name+'开始看动画');
    $('prevPage').disabled = n === 0;
    $('nextPage').disabled = n === book.chapters.length - 1;
    $('pageNumber').textContent = n + 1 + ' / ' + book.chapters.length;
    const key = 'journey-' + (n + 1) + '.jpg';
    const img = new Image(390, 844);
    img.id = 'chapterShot';
    img.alt = scene.name + ' · 第 ' + scene.first + ' 关实机画面';
    img.draggable = false;
    retry.hidden = true;
    frame.setAttribute('aria-busy', 'true');
    const finish = () => {
      frame.setAttribute('aria-busy', 'false');
      $('chapterShot').replaceWith(img);
    };
    img.onload = () => {
      if (request !== current) return;
      finish();
      if (!calm.matches && dir && img.animate)
        img.animate(
          [
            { transform: 'translateX(' + dir * 16 + 'px)', opacity: 0.65 },
            { transform: 'translateX(0)', opacity: 1 },
          ],
          { duration: 230, easing: 'ease-out' },
        );
    };
    img.onerror = () => {
      if (request !== current) return;
      frame.setAttribute('aria-busy', 'false');
      $('chapterShot').hidden = true;
      retry.hidden = false;
    };
    img.src = (archivePhotos?.[key] || './screens/' + key) + (reload ? '?again=' + current : '');
    const hash = '#journey-' + (n + 1);
    if (location.hash !== hash) history.replaceState(null, '', hash);
  };
  const openBook = (k) => {
    if (!album.open) album.showModal();
    showPage(k);
  };
  function route() {
    const hit = location.hash.match(/^#journey(?:-(\d+))?$/);
    if (!hit) {
      if (album.open) album.close();
      return;
    }
    openBook(Math.max(0, Math.min(book.chapters.length - 1, (+hit[1] || 1) - 1)));
  }
  for (const id of ['showJourney', 'fromChapter']) {
    $(id).onclick = (e) => {
      if (!album.showModal || e.shiftKey || e.ctrlKey || e.metaKey || e.altKey) return;
      e.preventDefault();
      previous = location.hash;
      history.pushState(null, '', '#journey');
      openBook(id === 'fromChapter' ? chapterChoice.selectedIndex : 0);
    };
  }
  album.onclose = () => {
    ++request;
    if (/^#journey/.test(location.hash))
      history.replaceState(null, '', location.pathname + location.search + previous);
    previous = '';
    start = null;
  };
  album.onclick = (e) => {
    if (e.target === album) album.close();
  };
  $('endJourney').onclick = () => album.close();
  $('watchReel').onclick = () => $('reel').click();
  $('prevPage').onclick = () => showPage(n - 1);
  $('nextPage').onclick = () => showPage(n + 1);
  page.onchange = () => showPage(page.selectedIndex);
  retry.onclick = () => showPage(n, true);
  album.onkeydown = (e) => {
    if (e.target === page || e.ctrlKey || e.altKey || e.metaKey) return;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      showPage(n + (e.key === 'ArrowLeft' ? -1 : 1));
    }
  };
  frame.onpointerdown = (e) => {
    if (e.button !== 0 || !e.isPrimary || e.target === retry) return;
    start = { x: e.clientX, y: e.clientY, id: e.pointerId };
    frame.setPointerCapture(e.pointerId);
  };
  frame.onpointercancel = () => {
    start = null;
  };
  frame.onpointerup = (e) => {
    if (!start || start.id !== e.pointerId) return;
    const x = e.clientX - start.x,
      y = e.clientY - start.y;
    start = null;
    if (Math.abs(x) > Math.max(32, Math.abs(y) * 1.2)) showPage(n + (x < 0 ? 1 : -1));
  };
  if (album.showModal) {
    window.addEventListener('hashchange', route);
    route();
  }
}
