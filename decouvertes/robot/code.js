/* برنامج Arduino للروبوت المتجنّب للحواجز، حسب إعدادات التلميذ */
const robotCode = ({speed, safe, turn}) => `#include <Servo.h>   // مكتبة محرّك السيرفو

// أرجل الأردوينو
const int ENA = 5, IN1 = 2, IN2 = 4;   // عجلات اليسار
const int ENB = 6, IN3 = 7, IN4 = 8;   // عجلات اليمين
const int TRIG = 12, ECHO = 11;        // المستشعر
const int SERVO_PIN = 9;               // السيرفو

// إعداداتي
const int SPEED = ${speed};      // السرعة من 0 إلى 255
const int SAFE  = ${safe};       // مسافة الأمان بالصنتمتر
const int TURN  = ${turn};      // مدّة الدوران بالميلي ثانية

Servo head;

void setup() {              // يُنفَّذ مرّة واحدة
  pinMode(ENA, OUTPUT); pinMode(IN1, OUTPUT); pinMode(IN2, OUTPUT);
  pinMode(ENB, OUTPUT); pinMode(IN3, OUTPUT); pinMode(IN4, OUTPUT);
  pinMode(TRIG, OUTPUT); pinMode(ECHO, INPUT);
  head.attach(SERVO_PIN);
  head.write(90);           // أنظر إلى الأمام
  stopMotors();
  delay(2000);              // أضع الروبوت على الأرض
}

void loop() {               // يتكرّر دون توقّف
  if (distance() > SAFE) {
    drive(SPEED, SPEED);    // الطريق خالٍ: إلى الأمام
  } else {
    stopMotors();
    delay(200);
    drive(-SPEED, -SPEED);  // أرجع قليلًا
    delay(300);
    stopMotors();
    int right = look(20);   // أنظر إلى اليمين
    int left  = look(160);  // أنظر إلى اليسار
    head.write(90);
    delay(300);
    if (right > left) drive(SPEED, -SPEED);   // أدور يمينًا
    else              drive(-SPEED, SPEED);   // أدور يسارًا
    delay(TURN);
    stopMotors();
  }
  delay(50);
}

// أقيس المسافة بالصنتمتر
int distance() {
  digitalWrite(TRIG, LOW);  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH); delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  long t = pulseIn(ECHO, HIGH, 25000);  // زمن الذهاب والإياب
  if (t == 0) return 400;               // لا يوجد حاجز قريب
  return t / 58;
}

int look(int angle) {
  head.write(angle);
  delay(400);
  return distance();
}

// left و right: موجب = إلى الأمام، سالب = إلى الخلف
void drive(int left, int right) {
  digitalWrite(IN1, left > 0);  digitalWrite(IN2, left < 0);
  digitalWrite(IN3, right > 0); digitalWrite(IN4, right < 0);
  analogWrite(ENA, abs(left));
  analogWrite(ENB, abs(right));
}

void stopMotors() { drive(0, 0); }
`;
