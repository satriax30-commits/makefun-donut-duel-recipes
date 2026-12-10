// Donut Duel: Recipes Go Head to Head
// Entry: a Chinese (Simplified) tangzhong overnight-fermented donut recipe
// with two glazes (brown-butter vanilla-bean + salted caramel).
// Deterministic: Node 22 stdlib only, no network, no randomness, no wall-clock.
// Writes exactly one recipe text to <output>/entry.txt (1-1000 characters).
import { mkdirSync, writeFileSync } from "node:fs";

// The recipe text. Every number is a real, checked baking value for a
// 1 kg-flour yeast donut batch: tangzhong 50 g flour + 250 g milk cooked to
// 65 C (net 300 g), yeast 13 g, salt 16 g, sugar 110 g, butter 90 g,
// milk 520 g, proof 27-28 C, fry 175-180 C, 60-90 s per side, centre 94 C.
const ENTRY = [
  "焦香黄油香草豆甜甜圈（汤种隔夜发酵）",
  "面团（烘焙百分比，面粉1000克为100%）：高筋面粉1000克（100%）、25℃全脂牛奶520克（52%）、细砂糖110克（11%）、室温全蛋2个约100克（10%）、即发干酵母13克（1.3%）、细盐16克（1.6%）、无盐黄油90克（9%），其中50克面粉与250克牛奶先做汤种，面团总重约1849克。",
  "工具：厨师机或手揉、擀面杖、8厘米环切模、厨房温度计、晾架。撒面：烤香杏仁碎20克、海盐碎少许。",
  "汤种：50克面粉加250克牛奶，小火不停搅拌煮至65℃成浓稠糊状，净重300克，表面贴保鲜膜，放凉至27℃再用。",
  "揉面：面粉、酵母、糖、盐、牛奶、鸡蛋和全部汤种混合，低速揉3分钟成团，转高速揉8分钟，分两次加室温软化黄油继续揉10分钟，揉面约21分钟，至拉出薄而不断的膜，面团终温26℃。",
  "发酵：面团收圆盖膜，28℃发酵60分钟至两倍大，手指戳洞不回缩，排气后冷藏过夜12小时，取出回温30分钟再整形，冷面团直接擀会回缩。",
  "整形：面团擀至12毫米厚，切直径8厘米圆环、内孔3厘米，约24个，边角捏合再擀一次即可，勿超过两次以免出筋发硬，垫油纸盖膜28℃最后发酵35—55分钟，轻按缓慢回弹即好。",
  "油炸：玉米油或葵花籽油，油温175—180℃，油深至少5厘米，每次下4—5个，炸制时轻轻翻动一次，每面炸60—90秒至金黄，中心温度94℃，捞出沥油，油温回升至175℃再下下一批，晾架放凉15分钟，趁热蘸糖霜或放凉再淋糖霜。",
  "焦香黄油香草糖霜：无盐黄油60克小火煮至琥珀色冒焦香，香草荚剖开取籽，离火加香草籽1根、过筛糖粉180克、热牛奶35克、细盐1克，搅至顺滑，45℃时将甜甜圈正面蘸入，静置10分钟凝固，荚壳埋入糖粉增香。",
  "咸味焦糖糖霜：细砂糖150克干锅小火熬至琥珀色，离火分两次加60℃淡奶油120克，小心溅烫，再加无盐黄油30克、海盐3克搅匀，放凉至40℃淋面，撒少许海盐碎。",
  "成品：约24个，每个约55克；面洞与边角约500克另做小圆球。半数蘸香草糖霜，半数淋咸味焦糖糖霜，趁糖霜未凝固撒杏仁碎，糖霜稍凝即可装盘。",
  "诀窍：1油温低于170℃吸油发腻，高于185℃外焦内生，全程用温度计盯住；2最后发酵过度按之不回弹，塌陷即废，宁可欠发十分钟；3当天吃完最佳，隔夜密封冷藏，冷冻可存两周，解冻后150℃回烤三分钟恢复松软。",
].join("\n");

function main(): void {
  // Gate self-check: the sealed scorer requires UTF-8 text of 1-1000
  // CHARACTERS (not bytes), not whitespace-only. Fail loudly here rather
  // than shipping an entry the gate would refuse.
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 1000) {
    throw new Error(`entry length ${chars} characters is outside the 1-1000 gate`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry is whitespace-only");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
}

main();
