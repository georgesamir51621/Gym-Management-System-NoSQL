// ضفنا مدرب جديد
db.coaches.insertOne({
  _id: ObjectId("60d5ec49f1b2c3d4e5f6a7c3"), // اديناه ID جديد ومميز
  Name: "Captain Tarek",
  Specialization: "CrossFit"
})
db.coaches.find({})


//  هنعمل خصومات لا مشترك جديد علي الاشتراك خلال شهر رمضان 20%
db.members.insertOne({
  FullName: "Mahmoud Ramadan",
  Email: "mahmoud.ramadan@gmail.com",
  Password: "fasting_pass_2024",
  Role: "Member",
  Age: 27,
  Package_id: ObjectId("60d5ec49f1b2c3d4e5f6a7b3"), // باقة 3 شهور (1300 )
  Coach_id: ObjectId("60d5ec49f1b2c3d4e5f6a7c3"),   // كابتن طارق
  
  //  (تاريخ الاشتراك والخصم):
  JoinDate: new Date("2024-03-15"), // اشترك في نص شهر 3 (رمضان)
  PaidAmount: 1040,                 // السعر بعد الخصم (بدل 1300)
  PromoCode: "RAMADAN_20",          // كود الخصم ا
  
  Measurements: [
    { Weight: 82, DateRecorded: new Date("2024-03-15") }
  ]
})
db.members.find({})

// عاوز اعرف مين اسفتاد بعرض رمضان
db.members.find({
  PromoCode: "RAMADAN_20"
})

// التقرير الأول: تفاصيل اشتراكات الأعضاء بالكامل
db.members.aggregate([
  // 1. اربط بجدول الباقات
 {$match:{Role:"Member"}},
  {
    $lookup: {
      from: "packages",
      localField: "Package_id",
      foreignField: "_id",
      as: "PackageInfo"
    }
  },
  // 2. اربط بجدول الكباتن
  {
    $lookup: {
      from: "coaches",
      localField: "Coach_id",
      foreignField: "_id",
      as: "CoachInfo"
    }
  },
  // 3. فك المصفوفات اللي رجعت عشان الشكل يبقى نظيف
  { $unwind: { path: "$PackageInfo", preserveNullAndEmptyArrays: true } },
  { $unwind: { path: "$CoachInfo", preserveNullAndEmptyArrays: true } },
  
  // 4. اختار الحقول اللي عايزها تظهر بس (عشان التقرير يبقى شيك)
  {
    $project: {
      _id: 0,
      MemberName: "$FullName",
      Role: 1,
      PackageName: "$PackageInfo.Name",
      CoachName: "$CoachInfo.Name",
      DiscountCode: "$PromoCode" // هيظهر لمحمود بس عشان هو اللي عنده الكود
    }
  }
])

db.members.aggregate([
{$match:{Role:"Member"}},
{
    $group: {
      _id: "$Coach_id",
      TotalTrainees: { $sum: 1 }
    }
  },
{
    $lookup: {
      from: "coaches",
      localField: "_id",
      foreignField: "_id",
      as: "CoachDetails"
    }
  },
  { $unwind: "$CoachDetails" },  
{
    $project: {
      _id: 0,
      CoachName: "$CoachDetails.Name",
      TotalTrainees: 1
    }
  },
{
    $sort: { TotalTrainees: -1 } // -1 يعني تنازلي (من الأكتر للأقل)
  }    


])