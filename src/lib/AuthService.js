import users from "../data/dataUser.json";

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const loginService = async (email, password) => {
    await delay(800);

    const user = user.find (
        u => u.email === email && u.password === password
    );

    if (!user){
        throw new Error("Email atau Password salah");
    }

    return {
        token: "mock-jwt-token-123456",
        user
    };
};

export const registerService = async (payload) => {
    await delay(800);

    const exist = users.find(u => u.email === payload.email);

    if(exist){
        throw new Error("Email sudah terdaftar");
    }

    const newUser = {
        id: users.length + 1,
        ...payload
    };

    users.push(newUser);

    return newUser;
}