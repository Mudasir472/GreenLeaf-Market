import shipping from "../assets/images/shipping.jpg"
function Shipping() {
    return (<>
        <div className="container mx-auto my-5">
            <div
                style={{
                    background: 'linear-gradient(91deg, rgba(255, 190, 17, 0.06) 0%, rgba(77, 137, 10, 0.03) 99.9%)'
                }} className="shipping p-[26px] mt-[2.3rem] flex items-center justify-between">
                <div className="ship w-[32%] flex items-center justify-between">
                    <div className="left">
                        <img src={shipping} alt="" />
                    </div>
                    <div className="right w-[80%]">
                        <h1 className="text-xl font-bold">Free Shipping</h1>
                        <p className="text-[#646373]">shipping on your order. No
                            extra charges for delivery.</p>
                    </div>
                </div>
                <div className="payment flex w-[32%] items-center justify-between ">
                    <div className="left">
                        <img src={shipping} alt="" />

                    </div>
                    <div className="right w-[80%]">
                        <h1 className="text-xl font-bold">Secure Payments</h1>
                        <p className="text-[#646373]">our financial information is
                            protected</p>
                    </div>
                </div>
                <div className="support flex w-[32%] items-center justify-between ">
                    <div className="left">
                        <img src={shipping} alt="" />

                    </div>
                    <div className="right w-[80%]">
                        <h1 className="text-xl font-bold">24 Hour Support</h1>
                        <p className="text-[#646373]">We're here to help whenever
                            you need us.</p>
                    </div>
                </div>
            </div>
        </div>
    </>);
}

export default Shipping;