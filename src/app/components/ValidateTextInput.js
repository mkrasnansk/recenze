"use client";
import { cn } from "@/lib/utils";
import { useI18n } from "@/locales/client";
import React, { useCallback } from "react";

export const ValidateTextInput = ({ state, name, className }) => {
	const t = useI18n();
	const validating = useCallback(() => {
		if (!state?.issues) {
			return;
		}
		const input = state.issues.find((e) => e.path[0] === name);
		if (!!input) {
			return <div className={cn(" text-xs text-red-600 font-light", className)}>{t(`messages.${input.message}`)}</div>;
		} else {
			return;
		}
	}, [state]);

	return validating();
};
