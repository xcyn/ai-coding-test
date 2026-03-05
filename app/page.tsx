import Image from "next/image"

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-pink-50 via-sky-50 to-violet-50 text-slate-800">
      {/* 顶部祝福与主视觉 */}
      <section className="w-full pt-16 pb-12 px-4 sm:px-6">
        <div className="mx-auto max-w-4xl flex flex-col items-center text-center">
          <p className="text-xs tracking-[0.3em] font-semibold text-pink-500 uppercase mb-4">
            熊 一 只 · 3 岁 啦
          </p>
          <h1 className="text-4xl sm:text-5xl font-black leading-tight text-pink-600 drop-shadow-sm">
            熊一只三岁生日快乐
          </h1>
          <p className="mt-4 text-sm sm:text-base text-slate-600 max-w-xl">
            今天是熊一只三岁的大日子，愿你永远健康快乐、被爱包围，
            世界对你温柔，你对世界发光。
          </p>

          <div className="mt-8 flex flex-col items-center gap-6">
            <div className="relative">
              <div className="absolute -top-4 -left-6 h-10 w-10 rounded-full bg-pink-200/70 blur-md" />
              <div className="absolute -bottom-4 -right-6 h-10 w-10 rounded-full bg-sky-200/70 blur-md" />
              <div className="relative rounded-full border-4 border-pink-200 shadow-[0_15px_40px_rgba(248,187,208,0.8)] overflow-hidden w-48 h-48 sm:w-60 sm:h-60 bg-white/80">
                <Image
                  src="/images/9aee59430a647caab88a49c816088a2a.jpg"
                  alt="熊一只三岁生日照片"
                  width={480}
                  height={480}
                  className="object-cover"
                  priority
                  sizes="(max-width: 640px) 12rem, 15rem"
                />
              </div>
            </div>

            <div className="inline-flex flex-wrap items-center justify-center gap-3 rounded-full bg-white/80 px-5 py-2 text-xs sm:text-sm shadow-sm">
              <span className="font-semibold text-pink-500">三岁·小小冒险家</span>
              <span className="h-1 w-1 rounded-full bg-pink-300" />
              <span className="text-slate-500">成长每一步，都值得被好好纪念</span>
            </div>
          </div>
        </div>
      </section>

      {/* 派对信息 / 小档案 */}
      <section className="px-4 sm:px-6 pb-10">
        <div className="mx-auto max-w-4xl grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          <div className="rounded-2xl bg-white/90 shadow-sm p-5 flex flex-col gap-2">
            <p className="text-xs font-semibold text-pink-400 tracking-wide">
              小小生日愿望
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              希望熊一只永远拥有笑起来弯弯的眼睛，
              有喜欢的玩具、勇敢的心，还有永远爱你的家人。
            </p>
          </div>
          <div className="rounded-2xl bg-white/90 shadow-sm p-5 flex flex-col gap-2">
            <p className="text-xs font-semibold text-sky-400 tracking-wide">
              今天的主角
            </p>
            <ul className="text-sm text-slate-600 space-y-1">
              <li>姓名：熊一只</li>
              <li>年龄：3 岁</li>
              <li>关键词：爱笑 · 爱玩 · 超级黏人小宝贝</li>
            </ul>
          </div>
          <div className="rounded-2xl bg-white/90 shadow-sm p-5 flex flex-col gap-2">
            <p className="text-xs font-semibold text-violet-400 tracking-wide">
              生日小记
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              谢谢你来到这个世界，带来了这么多欢笑。
              未来的每一年，都会有新的故事和新的惊喜等着你。
            </p>
          </div>
        </div>
      </section>

      {/* 成长瞬间 */}
      <section className="px-4 sm:px-6 pb-10">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-800 mb-3">
            熊一只的成长瞬间
          </h2>
          <p className="text-sm text-slate-600 mb-5">
            从软软的小宝宝，到现在会跑会跳的小朋友，
            每一个瞬间，都是专属于熊一只的珍贵记忆。
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-2xl bg-white/90 shadow-sm p-4 flex flex-col gap-2">
              <p className="text-xs font-semibold text-pink-400">1 岁 · 初见世界</p>
              <p className="text-sm text-slate-600">
                第一次学走路、第一次开口叫人，
                笨拙却努力的样子，暖到每个人心里。
              </p>
            </div>
            <div className="rounded-2xl bg-white/90 shadow-sm p-4 flex flex-col gap-2">
              <p className="text-xs font-semibold text-amber-400">2 岁 · 小小探索家</p>
              <p className="text-sm text-slate-600">
                会自己翻书、搭积木，喜欢问“这是什么”，
                世界因为你的好奇变得更有趣。
              </p>
            </div>
            <div className="rounded-2xl bg-white/90 shadow-sm p-4 flex flex-col gap-2">
              <p className="text-xs font-semibold text-sky-400">3 岁 · 发光的小太阳</p>
              <p className="text-sm text-slate-600">
                会分享、会拥抱、会安慰别人，
                小小的你，已经开始学会温柔和爱。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 相册 / 祝福墙 */}
      <section className="px-4 sm:px-6 pb-14">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-800 mb-3">
            小小相册与生日祝福
          </h2>
          <p className="text-sm text-slate-600 mb-5">
            这一页，留给熊一只的可爱模样和大家的真心祝福。
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            <div className="rounded-2xl overflow-hidden bg-white/80 shadow-sm">
              <Image
                src="/images/384cfa155a47d7f078bc829686c7b73d.jpg"
                alt="熊一只吃蛋糕的可爱瞬间"
                width={640}
                height={480}
                className="w-full h-48 sm:h-56 object-cover"
                sizes="(max-width: 640px) 100vw, 50vw"
              />
            </div>
            <div className="rounded-2xl overflow-hidden bg-white/80 shadow-sm">
              <Image
                src="/images/b2749e85db72257a1f3659b61fbd7a5c.jpg"
                alt="熊一只专注吃蛋糕的瞬间"
                width={640}
                height={480}
                className="w-full h-48 sm:h-56 object-cover"
                sizes="(max-width: 640px) 100vw, 50vw"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-slate-700">
            <div className="rounded-2xl bg-white/90 shadow-sm p-4 leading-relaxed">
              生日快乐，小熊一只！愿你永远被温柔以待，
              有想要追逐的光，也有永远爱你的家人做后盾。
            </div>
            <div className="rounded-2xl bg-white/90 shadow-sm p-4 leading-relaxed">
              愿你每天都能睡个好觉，吃得香香，
              玩得开心，对世界永远保持好奇和勇气。
            </div>
            <div className="rounded-2xl bg-white/90 shadow-sm p-4 leading-relaxed">
              愿你长大的每一年，都比上一年更快乐，
              保持那份真诚的笑和闪闪发光的眼睛。
            </div>
          </div>
        </div>
      </section>

      {/* 底部简短文案 */}
      <footer className="w-full pb-6">
        <p className="text-center text-[11px] text-slate-500 px-4">
          致熊一只：愿你在被爱包围的世界里，慢慢长大，慢慢发光。
        </p>
      </footer>
    </main>
  )
}
