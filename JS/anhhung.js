var nameHero = "Hồ Thu Hằng";
var mssv = "88232020201";

document.write("Tôi tên là " + nameHero + " – MSSV: " + mssv + " sẽ quyết tâm trở thành 1 anh hùng JS");

var level = 1;
var xp = 0;
var skillPoints = 5;

level++;
xp = 150 * (level - 1) + 200;
skillPoints = skillPoints + xp / 10;

document.write("<br>" + nameHero + " sẽ là Anh Hùng Javascript");
document.write("<br>Cấp độ hiện tại của bạn là " + level);

var strength = 0.6 * skillPoints + 0.1 * xp;
var agility = 0.2 * skillPoints + 0.2 * xp;
var intel = 0.2 * skillPoints + 10 * level;

document.write("<br>Chỉ số strength của bạn là " + strength);
document.write("<br>Chỉ số agility của bạn là " + agility);
document.write("<br>Chỉ số intel của bạn là " + intel);

level++;
xp = xp + 200;
document.write("<br>LEVEL UP! Chúc mừng bạn lên cấp " + level + "! XP +200");

var nhapTen = prompt("Nhập lại tên của bạn:");
if (nhapTen === nameHero) {
  console.log("Chính xác! Bạn có trí nhớ rất tốt! intel +5!");
  document.write("<br>Chính xác! Bạn có trí nhớ rất tốt! intel +5!");
  intel = intel + 5;
} else {
  console.log("Tệ thật! Tên chính mình mà không nhớ sao?! intel -5!");
  document.write("<br>Tệ thật! Tên chính mình mà không nhớ sao?! intel -5!");
  intel = intel - 5;
}

var chon = prompt("Bạn muốn chọn phân cấp nào? a: Chiến Binh | b: Sát Thủ | c: Thợ Săn");
var phancap = "";

if (chon === "a") {
  phancap = "Chiến Binh";
  strength = strength + 15;
  agility = agility - 10;
  intel = intel - 5;
} else if (chon === "b") {
  phancap = "Sát Thủ";
  strength = strength - 15;
  agility = agility + 10;
  intel = intel + 5;
} else if (chon === "c") {
  phancap = "Thợ Săn";
  strength = strength - 15;
  intel = intel + 15;
}

if (phancap !== "") {
  document.write("<br>Phân cấp của bạn là: " + phancap);
}
document.write("<br>Chỉ số hiện tại -> strength: " + strength + ", agility: " + agility + ", intel: " + intel);

level++;
xp = xp + 700;
document.write("<br>LEVEL UP! Chúc mừng bạn lên cấp " + level + "! XP +700");

var health = 200;
var dragonHealth = 300;
var dragonAgi = 20;
var dragonStr = 15;
var dragonInt = 20;

var gameContinue = true;
while (gameContinue) {
  var heroHit = Math.random() * 100 > dragonAgi;
  if (heroHit) {
    dragonHealth = dragonHealth - strength;
    alert("TRẢM LONG! Bạn gây sát thương " + strength + " điểm cho Rồng!");
    var heroCritical = Math.random() * 100 < intel;
    if (heroCritical) {
      dragonHealth = dragonHealth - strength * 2;
      alert("CHÍ MẠNG! Bạn gây sát thương chí mạng thêm " + strength * 2 + " điểm cho Rồng!");
    }
  } else {
    alert("XÍ HỤT! Rồng đã lượn tránh được đòn tấn công của Bạn!");
  }

  var dragonHit = Math.random() * 100 > agility;
  if (dragonHealth <= 0) {
    gameContinue = false;
    alert("CHIẾN THẮNG!!! Chúc mừng bạn đã chiến thắng!!!");
    level = 6;
    xp = xp + 600;
    document.write("<br>BATTLE WON! Chúc mừng bạn đã đạt danh hiệu “Dũng sĩ diệt Rồng”!");
    document.write("<br>LEVEL UP! Chúc mừng bạn lên cấp " + level + "! XP +600");
  } else {
    if (dragonHit) {
      health = health - dragonStr;
      alert("HỎA CẦU! Rồng gây sát thương " + dragonStr + " điểm cho Bạn!");
      var dragonCritical = Math.random() * 100 < dragonInt;
      if (dragonCritical) {
        health = health - dragonStr * 2;
        alert("CHÍ MẠNG! Rồng gây sát thương chí mạng thêm " + dragonStr * 2 + " điểm cho Bạn!");
      }
    } else {
      alert("XÍ HỤT! Bạn đã tránh được đòn tấn công từ Rồng!");
    }
  }

  if (health <= 0) {
    gameContinue = false;
    alert("THẤT BẠI!!! Chúc mừng bạn đã có tên trên menu món tối của Rồng: Hiệp sĩ nướng lá lốt!");
    document.write("<br>GAME OVER! Bạn đã bị Rồng hạ gục!");
  }
}