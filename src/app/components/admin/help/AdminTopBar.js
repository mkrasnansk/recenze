"use client";
import React from "react";
import { Gradient } from "../../Gradient";
import { Container } from "../../layout/Container";
import { Navbar } from "../../layout/Navbar";
import Link from "next/link";
import { ChevronRightIcon } from "@heroicons/react/24/outline";
import { useI18n } from "@/locales/client";

export const AdminTopBar = () => {
	const t = useI18n();
	return (
		<div>
			<Container className="relative mx-3">
				<Navbar banner={t("admin.title")} />
			</Container>
		</div>
	);
};
