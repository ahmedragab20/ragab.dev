import type { Meta, StoryObj } from "@storybook/react-vite";
import { useEffect, useRef, type ReactNode } from "react";
import {
  bindKeyboard,
  bindSlips,
  Keyboard,
  PageFooter,
  PageHeader,
  PostList,
  Screen,
  ScreenPanel,
  Slip,
  SlipsNote,
  TalkPanel,
  type KeyboardProps,
} from "./index";
import "./page.css";

/** The page surface has its own tokens, so the theme toolbar doesn't change it. */
function PageSurface({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const unbind = [bindSlips(root), bindKeyboard(root)];
    return () => unbind.forEach((stop) => stop());
  }, []);
  return (
    <div ref={ref} className="ragab-page" data-theme="press-a-key">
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

/** Press S or D, hold Option, or press Delete. */
function Desk({ enter }: Pick<KeyboardProps, "enter">) {
  return (
    <div className="ragab-desk">
      <div className="ragab-page__wrap ragab-desk__top">
        <div className="ragab-desk__intro">
          <h1 className="ragab-page__title">
            I build <Slip>websites, no wait,</Slip> tools for developers.
          </h1>
          <p role="status">
            <SlipsNote
              before="Delete takes out my slips."
              after="That’s how sawt would have typed it."
            />
          </p>
        </div>
        <Screen>
          <ScreenPanel
            first
            id="story-sawt"
            letter="s"
            tone="blue"
            title="sawt"
            art="sawt"
            links={[{ label: "Get sawt", href: "#get" }]}
          >
            It’s <Slip>a website, sorry,</Slip> a Mac app.
          </ScreenPanel>
          <ScreenPanel
            id="story-diffing"
            letter="d"
            tone="green"
            title="diffing"
            art="diffing"
            links={[{ label: "Get diffing", href: "#get" }]}
          >
            Where I <Slip>argue with, I mean,</Slip> review my coding agents.
          </ScreenPanel>
          <TalkPanel
            said="Tell Sarah to bring the cake, no wait, Sam."
            typed="Tell Sam to bring the cake."
            notes={{
              said: "This is what I say. Let go when it’s done.",
              typed: "That’s what sawt types.",
              short: "Hold Option until the whole sentence is there, then let go.",
            }}
          />
        </Screen>
      </div>
      <Keyboard
        name="Ahmed Ragab"
        letters={[
          { letter: "s", label: "sawt", href: "#story-sawt", tone: "blue" },
          { letter: "d", label: "diffing", href: "#story-diffing", tone: "green" },
        ]}
        enter={enter}
      />
    </div>
  );
}

export const ScreenAndKeyboard: Story = { render: () => <Desk /> };

/** Return is a plain key until there's somewhere for it to go. */
export const WithReturn: Story = {
  render: () => <Desk enter={{ label: "for founders", href: "https://example.com" }} />,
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
          { label: "Work", href: "#work" },
          { label: "Terminal", href: "#terminal" },
        ]}
        action={{ label: "For founders", href: "https://example.com" }}
      />
      <PageFooter email="hi@example.com" links={[{ label: "GitHub", href: "#github" }]}>
        A line about the work.
      </PageFooter>
    </>
  ),
};
