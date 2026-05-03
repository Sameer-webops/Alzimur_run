import { InputType, Field, Int } from "type-graphql";

@InputType()
export class RegisterInput {
  @Field()
  name!: string;

  @Field()
  gender!: string;

  @Field(() => Int)
  age!: number;

  @Field()
  email!: string;

  @Field()
  password!: string;
}