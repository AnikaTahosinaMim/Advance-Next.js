export const CreatServerActions = async(fromData)=>{
    'use server'
    const name = fromData.get("name")
    console.log("name of from data",name)

}