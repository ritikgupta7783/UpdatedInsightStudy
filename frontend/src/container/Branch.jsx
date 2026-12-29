import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { SiLeetcode } from "react-icons/si";

const Branch = () => {
    const branch = [
        { head: "JEE/NEET Mock Test", desc: "Experience real-time JEE & NEET mock tests with authentic exam patterns.", to: "/" },
        { head: "Assam Board", desc: "Comprehensive solutions for Assam Board previous years questions to help you excel in exams.", to: "/" },
        { head: "Other Boards (Coming Soon)", desc: "Detailed solutions for CBSE, ICSE, and various state boards to strengthen your exam preparation.", to: "/" },
        { head: "UPSC Notes (Coming Soon)", desc: "Topic-wise explanations and solutions for popular coding interview problems.", to: "/" },
        { head: "LeetCode Solutions", desc: "Topic-wise explanations and solutions for popular coding interview problems.", to: "/leetcode" },
        { head: "Government Exam (Coming Soon)", desc: "Year-wise solutions for previous years' questions to boost your preparation.", to: "/" },
    ];

    const [jee, setJee] = useState(false);
    const [assmese, setAssmese] = useState(false);
    

    return (
        <div className="flex justify-center mb-14 items-center w-full relative top-8">
            <div className="flex flex-col gap-8 md:grid grid-cols-3 w-11/12 gap-y-20 place-items-center p-8">
                {branch.map((item, index) => (
                    <div key={index} className="relative">
                        {/* Outer Card Link */}
                        <Link
                            to={(index === 0 || index === 1) ? "#" : item.to} // Prevent navigation for index 0
                            onClick={(e) => {
                                if (index === 0) {
                                    e.preventDefault(); // Stop navigation
                                    setJee((prev) => !prev);
                                    setAssmese(false);
                                }
                                else if(index===1){
                                    e.preventDefault(); // Stop navigation
                                    setAssmese((prev) => !prev);
                                    setJee(false);
                                }
                                else{
                                    setJee(false);
                                    setAssmese(false);
                                }
                            }}
                            className="block"
                        >
                            <div className="card bg-base-100 w-72 py-4 shadow-lg hover:shadow-lg hover:scale-105 transition-transform duration-500 ease-in-out">
                                {index === 4 && <div className="mx-auto mt-4 grid size-16 place-items-center rounded-2xl bg-slate-950 text-orange-400"><SiLeetcode size={38}/></div>}
                                <div className="card-body text-center flex flex-col justify-center items-center">
                                    <h2 className="card-title text-center text-2xl">{item.head}</h2>
                                    <p>{item.desc}</p>{index === 4 && <span className="mt-2 inline-flex items-center gap-1 text-sm font-bold text-orange-600">Explore solutions <ArrowUpRight size={15}/></span>}
                                </div>
                            </div>
                        </Link>

                        {/* Buttons for JEE/NEET (Only for Index 0) */}
                        {index === 0 && (
                            <div
                                className={`flex justify-center items-center gap-4 mt-4 transition-display duration-500 ${jee ? "block" : "hidden pointer-events-none"
                                    }`}
                            >
                                <Link to="/jeetest">
                                    <button className="btn btn-primary">JEE</button>
                                </Link>
                                <Link to="/neettest">
                                    <button className="btn btn-primary">NEET</button>
                                </Link>
                            </div>
                        )}

                        {/* Buttons for assamese/english (Only for Index 1) */}
                        {index === 1 && (
                            <div
                                className={`flex justify-center items-center gap-4 mt-4 transition-display duration-500 ${assmese ? "block" : "hidden pointer-events-none"
                                    }`}
                            >
                                <Link to="/assamboard/assamese">
                                    <button className="btn btn-primary">অসমীয়া</button>
                                </Link>
                                <Link to="/assamboard/english">
                                    <button className="btn btn-primary">English</button>
                                </Link>
                            </div>
                        )}

                    </div>
                ))}
            </div>
        </div>
    );
};

export default Branch;
