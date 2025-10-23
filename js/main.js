console.log('Hello, Parcel!');

async function test() {
    const promsie = Promise.resolve(123);
    console.log(await promsie);
}

test();