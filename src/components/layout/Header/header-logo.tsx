import { Link } from "react-router-dom";

export const HeaderLogo = () => {
    return (
        <>
            <Link to={'/'}>
                <div
                    className="flex text-3xl logotipo"
                >tech
                    <div className="flex gap-0.5">
                        <strong className="text-primary">.</strong>
                        <strong>s</strong>
                        <strong className="text-primary">t</strong>
                        <strong>o</strong>
                        <strong className="text-primary">r</strong>
                        <strong>e</strong>
                    </div>
                </div>
            </Link>
        </>
    );
}