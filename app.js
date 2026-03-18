const { MongoClient, ObjectId } = require("mongodb")

const url = "mongodb://localhost:27017"

const client = new MongoClient(url)

const dbname = "task-1"

async function handleUsers() {
    try {
        await client.connect()
        console.log("connect to DB successfuly")

        const db = client.db(dbname)
        const users = db.collection("users")
        // ------------  serie 1 ---------------//
        await addUser1(users)
        await addUser2(users)

        // ------------  serie 2 ---------------//
        await add_10_Users(users)
        // ------------  serie 3 ---------------//
        await find_Users_27(users)
        // ------------  serie 4 ---------------//
        await find_Users_27_3(users)
        // ------------  serie 5 ---------------//
        await findUser_ID(users, '69b88fefe664e969effae44f')
        // ------------  serie 6 ---------------//
        await count_Users_27(users)
        // ------------  serie 7 ---------------//
        await updateOneUser(users, '69b88fefe664e969effae450')
        //--------------serie 8-----------------//
        await updateManyUsers(users)
        //--------------serie 9-----------------//
        await deleteOneUser(users,'69b899e0cc30dd354c680eb5')
         //--------------serie 9-----------------//
        await deleteManyUsers(users)
        //  countUsers(users)
        // await limitUsers(users)
        // await updateUser(users,"69b6f15af2aa7de6e52955a7")
        // await updateManyUsers(users,"Ali")

        //     const result = await users.insertMany([{
        //         name: "Israa",
        //         age: 39,
        //         city: "Mansoura"

        //     },
        //     {
        //         name: "Mahmoud",
        //         age: 45,
        //         city: "Cairo"
        //     },
        //     {
        //     name: "Ali",
        //     age: 42,
        //     city: "Algiers"
        // },
        // {
        //         name: "Omar",
        //         age: 39,
        //         city: "Oran"

        //     },
        //     {
        //         name: "Ahmed",
        //         age: 37,
        //         city: "Alex"
        //     },
        //     {
        //     name: "Alaa",
        //     age: 29,
        //     city: "Algiers"
        // }
        //     ])
        //     console.log("inserted document id: ", result.insertedCount);
        // await addNewUser(users)
        // await findUser(users,"69b6f15af2aa7de6e52955a7")

    }
    catch (err) {
        console.log(err);
    }
}
handleUsers()

// async function addNewUser(users) {
//     const result = await users.insertOne({
//         name: "Mahmoud",
//         age: 45,
//         city: "Cairo"
//     })
//     console.log("inserted document id: ", result.insertedId);
// }
////////////////////////////////

// async function findUser(users,id){
//     const user=await users.findOne({_id: new ObjectId(id)})
//     if(user){
// console.log("found user: ",user)
//     }else{
//         console.log("User not found")
//     }
// }
///////////////////////////////////////////////////////
// async function countUsers(users) {
//     const count=await users.countDocuments({age:39})
//     console.log("users with the same age",count);
// }


//  async  function  countUsers(users){
//   const  count = await  users.countDocuments({ age : 29 })

//   console.log( "users with the same age :" , count)
//  }
// async function limitUsers(users) {
//     const data = await users.find({ age: 29 }).limit(3).toArray()
//     console.log(data);
// }
// async function updateUser(users, id) {
//     const result = await users.updateOne(
//         {
//             _id: new ObjectId(id)
//         },
//         {
//             $set: ({ name: "Marawan" }),
//             $inc:({age:100})
//         },

// )
// console.log("Modified: ",result.modifiedCount)
// console.log("the user is:",result);;
// }

// async function updateManyUsers(users,name){
//     const result=await users.updateMany(
//         {name},
//        { $set:{name:"Saleh"}}


//     )
// console.log("Modified",result.modifiedCount);
// }
async function addUser1(users) {
    const doc = await users.insertOne({
        name: "Mohamed",
        age: 63,
        city: "Mecca"
    })
    console.log("The id of the user1 is:", doc.insertedId)
}
async function addUser2(users) {
    const doc = await users.insertOne({
        name: "Mostafa",
        age: 50,
        city: "Madina"
    })
    console.log("The id of the user2 is:", doc.insertedId)
}
//----------------------------------------------------//
async function add_10_Users(users) {
    const doc = await users.insertMany(
        [
            {
                name: "Islam",
                age: 29,
                city: "Mansoura"
            },
            {
                name: "Samira",
                age: 35,
                city: "Aswan"
            },
            {
                name: "Sara",
                age: 27,
                city: "Hurghada"
            },
            {
                name: "Mosab",
                age: 27,
                city: "Luxor"
            },
            {
                name: "Khatab",
                age: 40,
                city: "Cairo"
            },
            {
                name: "Abbas",
                age: 27,
                city: "Giza"
            },
            {
                name: "Zobir",
                age: 35,
                city: "Madina"
            },
            {
                name: "Othman",
                age: 27,
                city: "Madina"
            },
            {
                name: "Omar",
                age: 50,
                city: "Madina"
            },
            {
                name: "Ali",
                age: 27,
                city: "Madina"
            }],
    )
    console.log("The count of inserted documents is:", doc.insertedCount)
}
//------------------------------------------//
async function find_Users_27(users) {
    const users27 = await users.find({ age: 27 }).toArray()
    console.log("The 27-year-old users are :", users27)
}
//------------------------------------------//
async function find_Users_27_3(users) {
    const first3 = await users.find({ age: 27 }).limit(3).toArray()
    console.log("The first three 27-year-old users are :", first3)
}
//------------------------------------------//
async function findUser_ID(users, id) {
    const user = await users.findOne({ _id: new ObjectId(id) })
    if (user) {
        console.log("Found user: ", user)
    } else {
        console.log("user not found")
    }
}
//------------------------------------------//
async function count_Users_27(users) {
    const count27 = await users.countDocuments({ age: 27 })
    console.log("The number of users aged 27 is :", count27)
}
//------------------------------------------//
async function updateOneUser(users, id) {

    const muser = await users.updateOne(
        { _id: new ObjectId(id) },
        {
            $set: { name: "Saber" },
            $inc: { age: 5 }
        },
    )
    console.log("The number of modified users  is :", muser.modifiedCount)
}
//------------------------------------------//
async function updateManyUsers(users) {

    const muser = await users.updateMany(
        {},
        {

            $inc: { age: 5 }
        },
    )
    console.log("The number of modified users  is :", muser.modifiedCount)
}
//------------------------------------------//
async function deleteOneUser(users,id) {
    const delUser=await users.deleteOne({_id:new ObjectId(id)})
 console.log("The number of deleted users  is :", delUser.deletedCount)
}
//------------------------------------------//
async function deleteManyUsers(users) {
    const delUser=await users.deleteMany({age:32})
 console.log("The number of deleted users  is :", delUser.deletedCount)
}