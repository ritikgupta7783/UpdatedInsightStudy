import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { SiLeetcode } from "react-icons/si";

const Branch = () => {
    const branch = [
        { id: "jee", head: "JEE/NEET Mock Test", desc: "Experience real-time JEE & NEET mock tests with authentic exam patterns.", to: "/" },
        { id: "assam", head: "Assam Board", desc: "Comprehensive solutions for Assam Board previous years questions to help you excel in exams." },
        { id: "leetcode", head: "LeetCode Solutions", desc: "Topic-wise explanations and solutions for popular coding interview problems.", to: "/leetcode" },
        { id: "upsc", head: "UPSC Notes (Coming Soon)", desc: "Exam-focused notes to support your UPSC preparation.", to: "/" },
        { id: "other", head: "Other Boards (Coming Soon)", desc: "Detailed solutions for CBSE, ICSE, and various state boards to strengthen your exam preparation.", to: "/" },
        { id: "government", head: "Government Exam (Coming Soon)", desc: "Year-wise solutions for previous years' questions to boost your preparation.", to: "/" },
    ];

    const [jeeOpen, setJeeOpen] = useState(false);
    const [assamOpen, setAssamOpen] = useState(false);

    const cardClassName = "card bg-base-100 w-full h-full min-h-64 py-4 shadow-lg hover:shadow-lg hover:scale-[1.02] transition-transform duration-300 ease-in-out";
    const cardBodyClassName = "card-body text-center flex flex-col justify-center items-center";

    return (
        <div className="flex justify-center mb-14 items-center w-full relative top-8">
            <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-fr w-11/12 gap-x-8 gap-y-16 place-items-stretch p-4 sm:p-8">
                {branch.map((item) => (
                    <div key={item.id} className="relative w-full h-full">
                        {item.id === "jee" ? (
                            <button
                                type="button"
                                aria-expanded={jeeOpen}
                                aria-controls="jee-test-options"
                                onClick={() => {
                                    setJeeOpen((open) => !open);
                                    setAssamOpen(false);
                                }}
                                className={`${cardClassName} cursor-pointer`}
                            >
                                <div className={cardBodyClassName}>
                                    <h2 className="card-title text-center text-2xl">{item.head}</h2>
                                    <p>{item.desc}</p>
                                </div>
                            </button>
                        ) : item.id === "assam" ? (
                            <button
                                type="button"
                                aria-expanded={assamOpen}
                                aria-controls="assam-board-options"
                                onClick={() => {
                                    setAssamOpen((open) => !open);
                                    setJeeOpen(false);
                                }}
                                className={`${cardClassName} cursor-pointer`}
                            >
                                <div className={cardBodyClassName}>
                                    <h2 className="card-title text-center text-2xl">{item.head}</h2>
                                    <p>{item.desc}</p>
                                </div>
                            </button>
                        ) : item.id === "leetcode" ? (
                            <Link to={item.to} className="block h-full">
                                <div className={cardClassName}>
                                    <div className="mx-auto mt-4 grid size-16 place-items-center rounded-2xl bg-slate-950 text-orange-400">
                                        <SiLeetcode size={38} />
                                    </div>
                                    <div className={cardBodyClassName}>
                                        <h2 className="card-title text-center text-2xl">{item.head}</h2>
                                        <p>{item.desc}</p>
                                        <span className="mt-2 inline-flex items-center gap-1 text-sm font-bold text-orange-600">
                                            Explore solutions <ArrowUpRight size={15} />
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        ) : (
                            <Link to={item.to} className="block h-full">
                                <div className={cardClassName}>
                                    <div className={cardBodyClassName}>
                                        <h2 className="card-title text-center text-2xl">{item.head}</h2>
                                        <p>{item.desc}</p>
                                    </div>
                                </div>
                            </Link>
                        )}

                        {item.id === "jee" && jeeOpen && (
                            <div
                                id="jee-test-options"
                                className="absolute left-0 right-0 top-full z-20 mt-3 flex justify-center gap-4"
                            >
                                <Link to="/jeetest">
                                    <button type="button" className="btn btn-primary btn-sm">JEE</button>
                                </Link>
                                <Link to="/neettest">
                                    <button type="button" className="btn btn-primary btn-sm">NEET</button>
                                </Link>
                            </div>
                        )}

                        {item.id === "assam" && (
                            <div
                                id="assam-board-options"
                                hidden={!assamOpen}
                                className="absolute left-0 right-0 top-full z-20 mt-3 grid grid-cols-2 gap-2 rounded-xl bg-base-100 p-2 shadow-lg"
                            >
                                <Link to="/assamboard/english" className="min-w-0">
                                    <button type="button" className="btn btn-primary btn-sm h-auto min-h-10 w-full whitespace-normal px-2 text-xs sm:text-sm">
                                        English Medium
                                    </button>
                                </Link>
                                <button
                                    type="button"
                                    disabled
                                    className="btn btn-primary btn-sm h-auto min-h-10 w-full min-w-0 whitespace-normal px-2 text-xs sm:text-sm"
                                    aria-label="Assamese Medium — Coming Soon"
                                >
                                    অসমীয়া মাধ্যম (Assamese Medium) — Coming Soon
                                </button>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Branch;
