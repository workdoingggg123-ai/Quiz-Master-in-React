import bcrypt from "bcryptjs";

async function Hashing(UserPassword) {

    const salt = await bcrypt.genSalt(10);

    const HashedPassword = await bcrypt.hash(
        UserPassword,
        salt
    );

    return HashedPassword;
}

export default Hashing;