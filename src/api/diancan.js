import setaxios from "@/utils/setaxios";

const headers = {
    "Content-Type": "application/x-www-form-urlencoded;charset=utf-8"
};

// 点餐首页
export function getDiancanIndex(data) {
    return setaxios.post("YiDiancan/index", {
        token: data.token 
    }, { headers });
}

// 品牌首页
export function getDiancanBrand(data) {
    return setaxios.post("YiDiancan/brand", {
        token: data.token,
        channel_no: data.channel_no,
        brandCode: data.brandCode
    }, { headers });
}

// 列表图 / banner
export function getDiancanBanner(data) {
    return setaxios.post("YiDiancan/banner", {
        token: data.token,
        channel_no: data.channel_no,
        flag: data.flag,
        type: data.type || ""
    }, { headers });
}

// 订单结算（你这里有两个 checkout，保留这个）
export function getDiancanOrderDetail(data) {
    return setaxios.post("YiDiancan/checkout", {
        token: data.token,
        orderCode: data.orderCode,channel_no: data.channel_no,
        customerCode: data.customerCode,
        brandCode: data.brandCode,
        money: data.money,
        extend: data.extend,
        requestTime: data.requestTime,
        thirdsign: data.thirdsign
    }, { headers });
}

// 福利卡列表（你后来发的文档明确说了是 card）
export function getDiancanCardList(data) {
    return setaxios.post("YiDiancan/card", {
        token: data.token,
        channel_no: data.channel_no, 
    }, { headers });
}

// 链接跳转
export function getDiancanUrl(token) {
    return setaxios.get(`YiDiancan/url/${token}`);
}

// 计算卡是否够支付
export function calculateDiancanPay(data) {
    return setaxios.post("YiDiancan/pay_date", {
        token: data.token,
        orderCode: data.orderCode,
        fulika: data.fulika,
        channel_no: data.channel_no,
        price: data.price
    }, { headers });
}

// 福利卡支付
export function payDiancanByCard(data) {
    return setaxios.post("YiDiancan/flkpay", {
        token: data.token,
        orderCode: data.orderCode,
        ka_ids: data.ka_ids,
        channel_no: data.channel_no,
        pass: data.pass,
        price: data.price
    }, { headers });
}

// 微信支付
export function payDiancanByWechat(data) {
    return setaxios.post("YiDiancan/wxpay", {
        token: data.token,
        orderCode: data.orderCode,
        channel_no: data.channel_no,
        ka_ids: data.ka_ids,
        openid: data.openid,
        price: data.price
    }, { headers });
}

// 支付成功回调
export function payDiancanSuccess(data) {
    return setaxios.post("YiDiancan/pay_success", {
        token: data.token,
        order_no: data.order_no,
        channel_no: data.channel_no,
    }, { headers });
}