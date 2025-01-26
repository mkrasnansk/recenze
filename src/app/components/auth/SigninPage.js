"use client";
import { Button, Description, Field, Input, Label } from "@headlessui/react";
import { zodResolver } from "@hookform/resolvers/zod";
// import { SignInWithEmailInput, signInWithEmailSchema } from "@schema/user.schema";
import { useParams, usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import { BsDiscord, BsFacebook, BsGithub } from "react-icons/bs";
import { FcGoogle } from "react-icons/fc";
import { MdEmail } from "react-icons/md";
import { ButtonIcon } from "../ButtonIcon";
import { signIn } from "next-auth/react";
import { useI18n } from "@/locales/client";
import z from "zod";
import AuthFeedbackMessage from "./AuthFeedBackMessage";
import { BackButton } from "../layout/BackButton";

export const signInWithEmailSchema = z.object({
	email: z.string().email(),
});
// default next-auth error messages mapped for each error type.
const errors = {
	Signin: "Try signing in with a different account.",
	OAuthSignin: "Try signing in with a different account.",
	OAuthCallback: "Try signing in with a different account.",
	OAuthCreateAccount: "Try signing in with a different account.",
	EmailCreateAccount: "Try signing in with a different account.",
	Callback: "Try signing in with a different account.",
	OAuthAccountNotLinked: "To confirm your identity, sign in with the same account you used originally.",
	EmailSignin: "The e-mail could not be sent.",
	CredentialsSignin: "Sign in failed. Check the details you provided are correct.",
	SessionRequired: "Please sign in to access this page.",
	default: "Unable to sign in.",
};

const SigninPage = () => {
	const t = useI18n();
	const searchParams = useSearchParams();

	const callbackUrl = searchParams.get("callbackUrl");
	const errorType = searchParams.get("error");

	const [isLoading, setIsLoading] = useState({
		github: false,
		email: false,
		facebook: false,
		google: false,
	});

	/**
	 * If one of the sign-in options is loading,
	 * the rest should be disabled.
	 */
	const getDisabledState = (type) => {
		return Object.entries(isLoading).some(([key, value]) => {
			return key !== type && value === true;
		});
	};

	const { handleSubmit, register } = useForm({
		resolver: zodResolver(signInWithEmailSchema),
	});

	const error = errorType && (errors[errorType] ?? errors.default);

	const handleSignIn = useCallback(
		(type) => async () => {
			setIsLoading((prev) => ({ ...prev, [type]: true }));

			await signIn(type, {
				callbackUrl: callbackUrl || "/",
			});

			setIsLoading((prev) => ({ ...prev, [type]: false }));
		},
		[callbackUrl]
	);

	const onEmailSubmit = useCallback(
		async (values) => {
			setIsLoading((prev) => ({ ...prev, email: true }));

			await signIn("email", {
				callbackUrl: callbackUrl || "/",
				email: values.email,
			});

			setIsLoading((prev) => ({ ...prev, email: false }));
		},
		[callbackUrl]
	);

	return (
		<>
			{/* <MetaTags title="Sign in" description="Sign in to your account" /> */}
			<div className="flex min-h-full items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
				<div className="w-full max-w-md space-y-8">
					<BackButton href="/" />
					<div>
						<AuthFeedbackMessage message={error} />
						<h1 className="mt-6 text-center text-2xl font-bold tracking-tight text-secondary-900 dark:text-white sm:text-3xl">
							{t("login.title")}
						</h1>
					</div>

					<div className="flex w-full flex-col gap-3">
						<ButtonIcon
							press={handleSignIn("google")}
							className="border-2 text-[#1976d2] rounded-md p-4 flex justify-center"
						>
							<FcGoogle size={20} />
							{t("login.providerGoogle")}
						</ButtonIcon>
						<ButtonIcon
							press={handleSignIn("facebook")}
							className="bg-indigo-500 text-white border rounded-md p-4 flex justify-center"
						>
							<BsFacebook size={19} />
							{t("login.providerFacebook")}
						</ButtonIcon>
						<ButtonIcon
							press={handleSignIn("github")}
							className="border bg-zinc-800/70 text-white rounded-md p-4 flex justify-center"
						>
							<BsGithub size={19} />
							{t("login.providerGithub")}
						</ButtonIcon>

						{/* <div className="inline-flex w-full items-center justify-between">
							<hr className="my-8 h-1 w-[42%] rounded border-0 bg-secondary-200 dark:bg-secondary-700" />
							<div className="absolute left-1/2 -translate-x-1/2 px-4">
								<p className="text-sm font-bold text-secondary-400">or</p>
							</div>
							<hr className="my-8 h-1 w-[42%] rounded border-0 bg-secondary-200 dark:bg-secondary-700" />
						</div> */}

						<div>
							{/* <form onSubmit={handleSubmit(onEmailSubmit)} className="flex flex-col gap-4">
								<Field>
									<Label className="text-sm/6 font-medium text-primary-800/70">E-mail</Label>
									<Input
										type="text"
										className="text-sm md:text-lg   border border-primary-500 w-full bg-transparent   rounded-md py-2"
										id="search"
										name="email"
									/>
								</Field>

								<Button type="submit" className="border bg-primary-800/70 text-white rounded-md p-4 flex justify-center">
									{t("login")}
								</Button>
							</form> */}
						</div>
					</div>
				</div>
			</div>
		</>
	);
};

export default SigninPage;

export async function getServerSideProps({ req, res }) {
	const session = await getServerAuthSession({ req, res });

	// If the user is already logged in, redirect.
	if (session) {
		return { redirect: { destination: "/" } };
	}

	// Could return the providers as an array if we wanted.
	// const providers = await getProviders();

	return {
		props: {},
	};
}
