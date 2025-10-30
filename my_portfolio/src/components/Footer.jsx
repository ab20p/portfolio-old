import React from "react";


export default function Footer() {
    return (
        <div>
            <div className="flex">
                <div className="flex-1">
                    <h3>Anisha</h3>
                    <p>Frontend Developer/....</p>
                </div>
                <div className="flex-1">
                    <form>
                        <input type="email" placeholder="Enter Email" />
                        <button>Subscribe</button>
                    </form>
                </div>
            </div>
        </div>
    )

}