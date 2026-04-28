let video;
let poseNet;
let poses = [];

function setup() {
  createCanvas(windowWidth, windowHeight);

  // 鏡頭
  video = createCapture(VIDEO);
  video.size(640, 480);
  video.hide();

  // PoseNet
  poseNet = ml5.poseNet(video, () => {
    console.log("PoseNet ready");
  });

  poseNet.on("pose", gotPoses);
}

function gotPoses(results) {
  poses = results;
}

function draw() {
  background(0);

  let boxW = 640;
  let boxH = 480;

  let x = (width - boxW) / 2;
  let y = (height - boxH) / 2;

  // ===== 標題 =====
  fill(255);
  textSize(22);
  textAlign(CENTER, CENTER);
  text("414730050 曹苡萱", width / 2, y - 30);

  // ===== 框 =====
  noFill();
  stroke(255);
  strokeWeight(2);
  rect(x, y, boxW, boxH);

  // ===== 鏡頭 =====
  image(video, x, y, boxW, boxH);

  // ===== Pose overlay =====
  push();
  translate(x, y);
  scale(boxW / video.width, boxH / video.height);

  drawSkeleton();
  drawFlowers();

  pop();
}

// ================= 骨架 =================
function drawSkeleton() {
  stroke(0, 255, 0);
  strokeWeight(2);

  for (let i = 0; i < poses.length; i++) {
    let skeleton = poses[i].skeleton;

    for (let j = 0; j < skeleton.length; j++) {
      let a = skeleton[j][0];
      let b = skeleton[j][1];

      line(a.position.x, a.position.y,
           b.position.x, b.position.y);
    }
  }
}

// ================= 花朵（核心） =================
function drawFlowers() {
  for (let i = 0; i < poses.length; i++) {
    let pose = poses[i].pose;

    // 👉 身體主要關鍵點
    drawFlower(pose.nose);
    drawFlower(pose.leftEye);
    drawFlower(pose.rightEye);

    drawFlower(pose.leftShoulder);
    drawFlower(pose.rightShoulder);

    drawFlower(pose.leftElbow);
    drawFlower(pose.rightElbow);

    drawFlower(pose.leftWrist);
    drawFlower(pose.rightWrist);

    drawFlower(pose.leftHip);
    drawFlower(pose.rightHip);

    drawFlower(pose.leftKnee);
    drawFlower(pose.rightKnee);

    drawFlower(pose.leftAnkle);
    drawFlower(pose.rightAnkle);
  }
}

// ================= 花朵樣式 =================
function drawFlower(part) {
  if (!part || part.confidence < 0.25) return;

  push();
  translate(part.x, part.y);

  noStroke();

  // 花瓣（環狀）
  fill("#FFF0AC");
  for (let i = 0; i < 8; i++) {
    ellipse(0, -10, 10, 16);
    rotate(PI / 4);
  }

  // 花心
  fill("#FFECF5");
  ellipse(0, 0, 10, 10);

  pop();
}

// ===== 全螢幕 =====
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
