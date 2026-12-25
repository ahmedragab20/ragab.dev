import type { Meta, StoryObj } from "@storybook/react-vite";
import { useEffect, useRef, type ReactNode } from "react";
import {
  bindSlips,
  FoundersLink,
  GxDialog,
  PageFooter,
  PageHeader,
  PostList,
  Said,
  SawtMark,
  Slip,
  SlipsToggle,
} from "./index";
import "./page.css";

/** The page surface has its own tokens, so the theme toolbar doesn't change it. */
function PageSurface({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => (ref.current ? bindSlips(ref.current) : undefined), []);
  return (
    <div ref={ref} className="ragab-page" data-theme="out-loud">
      {children}
    </div>
  );
}

const meta = {
  title: "Page/Parts",
  decorators: [
    (Story) => (
      <PageSurface>
        <Story />
      </PageSurface>
    ),
  ],
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Slips: Story = {
  render: () => (
    <div className="ragab-page__wrap ragab-hero">
      <h1 className="ragab-page__title">
        I build <Slip>websites, no wait,</Slip> tools for developers.
      </h1>
      <div className="ragab-hero__row">
        <SlipsToggle
          noteIn="The crossed-out words are my slips."
          labelIn="Take the slips out"
          noteOut="That’s how sawt would have typed it."
          labelOut="Put the slips back"
        />
      </div>
    </div>
  ),
};

export const Founders: Story = {
  render: () => (
    <div className="ragab-page__wrap ragab-hero">
      <div className="ragab-hero__row">
        <FoundersLink href="https://example.com" />
      </div>
    </div>
  ),
};

export const Sawt: Story = {
  render: () => (
    <div className="ragab-band">
      <div className="ragab-page__wrap ragab-sawt">
        <SawtMark />
        <div className="ragab-sawt__pairs">
          <Said
            said="Tell Sarah to bring the cake, no wait, Sam."
            typed="Tell Sam to bring the cake."
          />
          <Said
            said="There was no wait at the clinic today."
            typed="There was no wait at the clinic today."
            why="Here it’s what I’m saying, so it stays."
          />
        </div>
      </div>
    </div>
  ),
};

export const GxDialogs: Story = {
  render: () => (
    <div className="ragab-page__wrap ragab-hero">
      <div className="ragab-gx" aria-hidden="true">
        <GxDialog
          title="Revoke this passkey?"
          body="It stops working at once. Sara can add a new one."
          cancel="Cancel"
          confirm="Revoke passkey"
        />
        <GxDialog
          lang="ar"
          title="هل تريد إبطال مفتاح المرور هذا؟"
          body="يتوقف المفتاح عن العمل فورًا. يمكن لسارة إضافة مفتاح جديد."
          cancel="إلغاء"
          confirm="إبطال المفتاح"
        />
      </div>
    </div>
  ),
};

export const Posts: Story = {
  render: () => (
    <div className="ragab-page__wrap ragab-writing">
      <PostList
        posts={[
          {
            href: "#one",
            title: "A sample post",
            date: "2026-12-25",
            excerpt: "One line on what it says.",
          },
          { href: "#two", title: "One without an excerpt", date: "2026-11-02" },
        ]}
      />
    </div>
  ),
};

export const HeaderAndFooter: Story = {
  render: () => (
    <>
      <PageHeader
        links={[
          { label: "Tools", href: "#tools" },
          { label: "Work", href: "#work" },
        ]}
      />
      <PageFooter title="Your turn to talk." links={[{ label: "Email me", href: "#email" }]} />
    </>
  ),
};
