import { Resolver, Mutation, Arg, Query,Ctx } from "type-graphql";
import { User } from "../entity/User";
import { AppDataSource } from "../config/data-source";
import { RegisterInput } from "../entity/types/RegisterInput";
import { LoginInput } from "../entity/types/LoginInput";
import bcrypt from "bcryptjs";
import { generateToken } from "../utils/jwt";
import { AuthResponse } from "../entity/types/AuthResponse";
import { MyContext } from "../entity/types/Context";
import { sendOTP } from "../utils/sendEmail";

@Resolver()
export class UserResolver {

  // ✅ ADD THIS (important)
  @Query(() => String)
  hello() {
    return "Backend is working 🚀";
  }

//   @Mutation(() => User)
// async register(
//   @Arg("data") data: RegisterInput
// ): Promise<User> {

//   const repo = AppDataSource.getRepository(User);

//   const existingUser = await repo.findOne({
//     where: { email: data.email },
//   });

//   if (existingUser) {
//     throw new Error("Email already registered");
//   }

//   const hashedPassword = await bcrypt.hash(data.password, 10);

//   const user = repo.create({
//     ...data,
//     password: hashedPassword,
//   });

//   await repo.save(user);

//   return user;
// }

@Mutation(() => String)
async register(@Arg("data") data: RegisterInput): Promise<string> {

  const repo = AppDataSource.getRepository(User);

  const existingUser = await repo.findOne({
    where: { email: data.email },
  });

  if (existingUser) {
    throw new Error("Email already registered");
  }

  const hashedPassword = await bcrypt.hash(data.password, 10);

  // 🔢 generate OTP
  const otp = Math.floor(100000 + Math.random() * 900000).toString();

  const user = repo.create({
    ...data,
    password: hashedPassword,
    otp,
    otpExpiry: new Date(Date.now() + 5 * 60 * 1000), // 5 min
  });

  await repo.save(user);

  // 📧 send OTP
  await sendOTP(data.email, otp);

  return "OTP sent to email";
}

//verify OTP Mutation

@Mutation(() => String)
async verifyOTP(
  @Arg("email") email: string,
  @Arg("otp") otp: string
): Promise<string> {

  const repo = AppDataSource.getRepository(User);

  const user = await repo.findOne({ where: { email } });

  if (!user) {
    throw new Error("User not found");
  }

  if (user.otp !== otp) {
    throw new Error("Invalid OTP");
  }

  if (user.otpExpiry && user.otpExpiry < new Date()) {
    throw new Error("OTP expired");
  }

  user.isVerified = true;
  user.otp = undefined;
  user.otpExpiry = undefined;

  await repo.save(user);

  return "Email verified successfully";
}



@Mutation(() => AuthResponse)
async login(
  @Arg("data") data: LoginInput
): Promise<AuthResponse> {

  const repo = AppDataSource.getRepository(User);

  const user = await repo.findOne({
  where: { email: data.email },
});

if (!user) {
  throw new Error("User not found");
}

// ✅ Now TS knows user is not null
if (!user.isVerified) {
  throw new Error("Please verify your email first");
}

const isValid = await bcrypt.compare(
  data.password,
  user.password
);

  if (!isValid) {
    throw new Error("Invalid password");
  }

  // 🔑 generate token
  const token = generateToken(user.id);

  return {
    token,
    user,
  };
}

 // 🔐 PROTECTED ROUTE
  @Query(() => User)
  async me(@Ctx() ctx: MyContext): Promise<User> {
    if (!ctx.user) {
      throw new Error("Not authenticated");
    }

    const repo = AppDataSource.getRepository(User);

    const user = await repo.findOne({
      where: { id: ctx.user.userId },
    });

    if (!user) {
      throw new Error("User not found");
    }

    return user;
  }


  


}