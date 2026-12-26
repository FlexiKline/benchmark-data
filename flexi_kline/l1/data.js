window.BENCHMARK_DATA = {
  "lastUpdate": 1798291738266,
  "repoUrl": "https://github.com/FlexiKline/FlexiKline",
  "entries": {
    "L1 frame time (us/frame)": [
      {
        "commit": {
          "author": {
            "name": "Andy.Zhao",
            "username": "kangqiao",
            "email": "kangqiao610@gmail.com"
          },
          "committer": {
            "name": "Andy.Zhao",
            "username": "kangqiao",
            "email": "kangqiao610@gmail.com"
          },
          "id": "3eb8b96a970a2c9d194b8c148ace75aa708201b4",
          "message": "refactor(demo): make KlineState base interface-only, inject config factories via mixin\n\n- Rename MyKlineStateBase to KlineStateBase; turn createFlexiKlineConfig /\n  createIndicatorConfig into abstract methods, with concrete My* overrides\n  injected by MyKlineDataCenterMixin\n- Add framework BaseIndicatorConfig (IIndicatorConfig + ChangeNotifier skeleton)\n  in configuration.dart; drop the local demo copy and have\n  MyKlineIndicatorConfig extend the framework base with MyKlineStorageMixin\n- Unify MyKlineStorage into a mixin (MyKlineStorageMixin), remove the redundant\n  abstract class\n- Add customTooltips extension point in KlineStateBase and wire up\n  onCrossCustomTooltip in initState\n- Streamline related comments and copy",
          "timestamp": "2026-10-07T01:45:48Z",
          "url": "https://github.com/FlexiKline/FlexiKline/commit/3eb8b96a970a2c9d194b8c148ace75aa708201b4"
        },
        "date": 1792852781885,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "paint_frame/pan/base/cw7",
            "value": 651.3,
            "range": "±3.0%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/pan/base/cw2",
            "value": 872.4,
            "range": "±0.6%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/base/slow",
            "value": 613.3,
            "range": "±11.4%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/base/fast",
            "value": 713.8,
            "range": "±10.3%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/pan/multi/cw7",
            "value": 1080.9,
            "range": "±4.5%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/pan/multi/cw2",
            "value": 1486,
            "range": "±4.1%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/multi/slow",
            "value": 925.1,
            "range": "±15.1%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/multi/fast",
            "value": 1057.4,
            "range": "±17.1%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/zoom/base",
            "value": 571.1,
            "range": "±10.8%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/accurate/base",
            "value": 654.1,
            "range": "±13.6%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/zoom/multi",
            "value": 987.9,
            "range": "±14.9%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/accurate/multi",
            "value": 1445.7,
            "range": "±12.6%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/resize/multi",
            "value": 1120.1,
            "range": "±13.3%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/candles/hollow/cw2",
            "value": 812.3,
            "range": "±5.6%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/candles/ohlc/cw2",
            "value": 793.1,
            "range": "±7.0%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/candles/line/cw2",
            "value": 481,
            "range": "±9.9%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/scale/base",
            "value": 663.8,
            "range": "±5.6%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/realtime/base",
            "value": 917.3,
            "range": "±2.2%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/startup/base",
            "value": 2402,
            "range": "±5.2%",
            "unit": "us"
          },
          {
            "name": "frame_scenarios/scale/multi",
            "value": 1161.3,
            "range": "±7.1%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/realtime/multi",
            "value": 1348.2,
            "range": "±8.1%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/startup/multi",
            "value": 2555,
            "range": "±21.3%",
            "unit": "us"
          },
          {
            "name": "frame_scenarios/load/candles-40",
            "value": 1018.5,
            "range": "±1.3%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/candles-140",
            "value": 1222.3,
            "range": "±8.2%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/candles-400",
            "value": 1707,
            "range": "±13.0%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-0",
            "value": 580,
            "range": "±4.5%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-3",
            "value": 773.7,
            "range": "±11.3%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-7",
            "value": 1012,
            "range": "±13.3%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-14",
            "value": 1405.2,
            "range": "±17.6%",
            "unit": "us/frame"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Andy.Zhao",
            "username": "kangqiao",
            "email": "kangqiao610@gmail.com"
          },
          "committer": {
            "name": "Andy.Zhao",
            "username": "kangqiao",
            "email": "kangqiao610@gmail.com"
          },
          "id": "1fed366e4b8ad8760bd5903c40c53cd70637969f",
          "message": "chore(release): prepare flexi_kline 2.6.0",
          "timestamp": "2026-10-13T08:56:14Z",
          "url": "https://github.com/FlexiKline/FlexiKline/commit/1fed366e4b8ad8760bd5903c40c53cd70637969f"
        },
        "date": 1792853160496,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "paint_frame/pan/base/cw7",
            "value": 246.5,
            "range": "±3.7%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/pan/base/cw2",
            "value": 270.3,
            "range": "±3.7%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/base/slow",
            "value": 398.7,
            "range": "±0.4%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/base/fast",
            "value": 586.1,
            "range": "±0.4%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/pan/multi/cw7",
            "value": 624.2,
            "range": "±2.1%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/pan/multi/cw2",
            "value": 851.9,
            "range": "±0.2%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/multi/slow",
            "value": 675.3,
            "range": "±3.6%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/multi/fast",
            "value": 937.1,
            "range": "±2.1%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/zoom/base",
            "value": 166.7,
            "range": "±8.2%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/accurate/base",
            "value": 341.3,
            "range": "±4.6%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/zoom/multi",
            "value": 599.8,
            "range": "±2.6%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/accurate/multi",
            "value": 1148.4,
            "range": "±3.4%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/resize/multi",
            "value": 711.5,
            "range": "±0.3%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/candles/hollow/cw2",
            "value": 249.1,
            "range": "±4.0%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/candles/ohlc/cw2",
            "value": 215,
            "range": "±3.9%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/candles/line/cw2",
            "value": 134.1,
            "range": "±8.5%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/scale/base",
            "value": 292.5,
            "range": "±7.8%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/realtime/base",
            "value": 506.4,
            "range": "±12.9%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/startup/base",
            "value": 2385,
            "range": "±13.2%",
            "unit": "us"
          },
          {
            "name": "frame_scenarios/scale/multi",
            "value": 699.1,
            "range": "±13.0%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/realtime/multi",
            "value": 898.2,
            "range": "±16.0%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/startup/multi",
            "value": 2222,
            "range": "±24.4%",
            "unit": "us"
          },
          {
            "name": "frame_scenarios/load/candles-40",
            "value": 254.8,
            "range": "±8.1%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/candles-140",
            "value": 327.8,
            "range": "±0.4%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/candles-400",
            "value": 410.5,
            "range": "±12.5%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-0",
            "value": 127.1,
            "range": "±7.1%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-3",
            "value": 350.6,
            "range": "±12.1%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-7",
            "value": 629.2,
            "range": "±8.3%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-14",
            "value": 1030.7,
            "range": "±7.4%",
            "unit": "us/frame"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kangqiao610@gmail.com",
            "name": "Andy.Zhao",
            "username": "kangqiao"
          },
          "committer": {
            "email": "kangqiao610@gmail.com",
            "name": "Andy.Zhao",
            "username": "kangqiao"
          },
          "distinct": true,
          "id": "d181774ffd663bae4f47832c6e04b69143a5f6b8",
          "message": "docs: refresh READMEs with features, performance table and benchmark index",
          "timestamp": "2026-10-24T22:20:05+08:00",
          "tree_id": "7789f0cda02680dfe0fff0bc8f3ced1715d64568",
          "url": "https://github.com/FlexiKline/FlexiKline/commit/d181774ffd663bae4f47832c6e04b69143a5f6b8"
        },
        "date": 1792853824101,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "paint_frame/pan/base/cw7",
            "value": 213.4,
            "range": "±4.2%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/pan/base/cw2",
            "value": 219.4,
            "range": "±1.8%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/base/slow",
            "value": 336,
            "range": "±2.1%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/base/fast",
            "value": 466.4,
            "range": "±5.4%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/pan/multi/cw7",
            "value": 505.5,
            "range": "±4.2%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/pan/multi/cw2",
            "value": 720.6,
            "range": "±4.8%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/multi/slow",
            "value": 544.3,
            "range": "±4.8%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/multi/fast",
            "value": 749.3,
            "range": "±4.2%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/zoom/base",
            "value": 125.6,
            "range": "±4.5%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/accurate/base",
            "value": 275.1,
            "range": "±1.5%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/zoom/multi",
            "value": 492,
            "range": "±0.4%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/accurate/multi",
            "value": 1018.4,
            "range": "±0.9%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/resize/multi",
            "value": 580.3,
            "range": "±2.1%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/candles/hollow/cw2",
            "value": 203.2,
            "range": "±3.7%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/candles/ohlc/cw2",
            "value": 172.3,
            "range": "±1.7%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/candles/line/cw2",
            "value": 113.7,
            "range": "±2.6%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/scale/base",
            "value": 263.8,
            "range": "±5.0%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/realtime/base",
            "value": 460.3,
            "range": "±4.3%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/startup/base",
            "value": 1851,
            "range": "±20.6%",
            "unit": "us"
          },
          {
            "name": "frame_scenarios/scale/multi",
            "value": 565.8,
            "range": "±1.6%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/realtime/multi",
            "value": 746.9,
            "range": "±1.6%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/startup/multi",
            "value": 2050,
            "range": "±14.4%",
            "unit": "us"
          },
          {
            "name": "frame_scenarios/load/candles-40",
            "value": 237.1,
            "range": "±7.6%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/candles-140",
            "value": 292.8,
            "range": "±0.0%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/candles-400",
            "value": 360.4,
            "range": "±1.9%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-0",
            "value": 103.3,
            "range": "±6.3%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-3",
            "value": 285.6,
            "range": "±1.9%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-7",
            "value": 490.9,
            "range": "±1.4%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-14",
            "value": 834.3,
            "range": "±1.2%",
            "unit": "us/frame"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kangqiao610@gmail.com",
            "name": "Andy.Zhao",
            "username": "kangqiao"
          },
          "committer": {
            "email": "kangqiao610@gmail.com",
            "name": "Andy.Zhao",
            "username": "kangqiao"
          },
          "distinct": true,
          "id": "c02e461404a6141531875047879e019293262ba8",
          "message": "chore(release): prepare 2.7.0 release\n\nUpdate the install examples to ^2.7.0, refresh the README performance table with the 2.7.0 on-device results, publish the 2026-11-04 benchmark session and add the missing FlexiNum.divSafe fix to the changelog.",
          "timestamp": "2026-11-04T13:21:00+08:00",
          "tree_id": "a708c07d8177e4b4b2ff7a2d215fd6c2b0cc7cdc",
          "url": "https://github.com/FlexiKline/FlexiKline/commit/c02e461404a6141531875047879e019293262ba8"
        },
        "date": 1793777409546,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "paint_frame/pan/base/cw7",
            "value": 259.3,
            "range": "±4.3%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/pan/base/cw2",
            "value": 285.6,
            "range": "±2.5%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/base/slow",
            "value": 383.3,
            "range": "±5.9%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/base/fast",
            "value": 559,
            "range": "±1.5%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/pan/multi/cw7",
            "value": 634.4,
            "range": "±1.1%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/pan/multi/cw2",
            "value": 807.2,
            "range": "±0.4%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/multi/slow",
            "value": 642,
            "range": "±2.7%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/multi/fast",
            "value": 922.8,
            "range": "±2.0%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/zoom/base",
            "value": 156.9,
            "range": "±12.8%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/accurate/base",
            "value": 335.8,
            "range": "±0.4%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/zoom/multi",
            "value": 576.9,
            "range": "±2.8%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/accurate/multi",
            "value": 1114.1,
            "range": "±1.5%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/resize/multi",
            "value": 685.1,
            "range": "±2.1%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/candles/hollow/cw2",
            "value": 248.1,
            "range": "±5.2%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/candles/ohlc/cw2",
            "value": 225.1,
            "range": "±2.5%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/candles/line/cw2",
            "value": 144.4,
            "range": "±10.3%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/scale/base",
            "value": 306.7,
            "range": "±4.4%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/realtime/base",
            "value": 491,
            "range": "±3.4%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/startup/base",
            "value": 2375,
            "range": "±4.8%",
            "unit": "us"
          },
          {
            "name": "frame_scenarios/scale/multi",
            "value": 634.4,
            "range": "±8.7%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/realtime/multi",
            "value": 860.5,
            "range": "±6.0%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/startup/multi",
            "value": 2415,
            "range": "±26.4%",
            "unit": "us"
          },
          {
            "name": "frame_scenarios/load/candles-40",
            "value": 257.7,
            "range": "±4.7%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/candles-140",
            "value": 328.9,
            "range": "±1.6%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/candles-400",
            "value": 414.2,
            "range": "±5.0%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-0",
            "value": 149.6,
            "range": "±6.9%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-3",
            "value": 341.8,
            "range": "±7.6%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-7",
            "value": 588.3,
            "range": "±1.6%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-14",
            "value": 982.1,
            "range": "±2.2%",
            "unit": "us/frame"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kangqiao610@gmail.com",
            "name": "Andy.Zhao",
            "username": "kangqiao"
          },
          "committer": {
            "email": "kangqiao610@gmail.com",
            "name": "Andy.Zhao",
            "username": "kangqiao"
          },
          "distinct": true,
          "id": "9854f4873b450959c87991083eb5a1a513993e3e",
          "message": "chore(release): prepare 2.7.1 release",
          "timestamp": "2026-11-06T18:46:01+08:00",
          "tree_id": "5f4324cb6e4339c0acb9e864967b4e45cc3bf2b4",
          "url": "https://github.com/FlexiKline/FlexiKline/commit/9854f4873b450959c87991083eb5a1a513993e3e"
        },
        "date": 1793963378040,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "paint_frame/pan/base/cw7",
            "value": 238.6,
            "range": "±7.2%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/pan/base/cw2",
            "value": 270.5,
            "range": "±3.8%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/base/slow",
            "value": 383.6,
            "range": "±1.3%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/base/fast",
            "value": 579.6,
            "range": "±1.6%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/pan/multi/cw7",
            "value": 624.5,
            "range": "±4.4%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/pan/multi/cw2",
            "value": 812.7,
            "range": "±0.3%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/multi/slow",
            "value": 669.3,
            "range": "±4.0%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/multi/fast",
            "value": 953.3,
            "range": "±1.4%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/zoom/base",
            "value": 166.8,
            "range": "±5.5%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/accurate/base",
            "value": 341.8,
            "range": "±1.3%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/zoom/multi",
            "value": 571.1,
            "range": "±1.6%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/accurate/multi",
            "value": 1089.2,
            "range": "±2.3%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/resize/multi",
            "value": 682.9,
            "range": "±0.4%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/candles/hollow/cw2",
            "value": 245.3,
            "range": "±2.3%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/candles/ohlc/cw2",
            "value": 216,
            "range": "±1.0%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/candles/line/cw2",
            "value": 141,
            "range": "±8.4%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/scale/base",
            "value": 312.3,
            "range": "±7.3%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/realtime/base",
            "value": 493.4,
            "range": "±2.7%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/startup/base",
            "value": 2244,
            "range": "±29.1%",
            "unit": "us"
          },
          {
            "name": "frame_scenarios/scale/multi",
            "value": 677.8,
            "range": "±1.8%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/realtime/multi",
            "value": 858.1,
            "range": "±1.1%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/startup/multi",
            "value": 2433,
            "range": "±27.1%",
            "unit": "us"
          },
          {
            "name": "frame_scenarios/load/candles-40",
            "value": 264.3,
            "range": "±4.0%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/candles-140",
            "value": 325.3,
            "range": "±3.1%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/candles-400",
            "value": 427.8,
            "range": "±0.0%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-0",
            "value": 156,
            "range": "±6.7%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-3",
            "value": 341.2,
            "range": "±8.6%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-7",
            "value": 584.9,
            "range": "±1.6%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-14",
            "value": 981.9,
            "range": "±1.3%",
            "unit": "us/frame"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kangqiao610@gmail.com",
            "name": "Andy.Zhao",
            "username": "kangqiao"
          },
          "committer": {
            "email": "kangqiao610@gmail.com",
            "name": "Andy.Zhao",
            "username": "kangqiao"
          },
          "distinct": true,
          "id": "5f59f5aa14db80f9a96031420d16c04bba210f55",
          "message": "fix(core): round derived candle spacing by the live width\n\nThe number of spacing parts was clamped by the saved SettingConfig.candleWidth,\nwhich only syncs when a zoom gesture ends. While zooming from a small width the\nspacing used stale parts, and on release it jumped to the value for the live\nwidth without paintDxOffset following, so the content under the focal point\nmoved.\n\nClamp the parts by the live candle width so the spacing is the same before and\nafter the gesture ends. Add regression cases that start zooming at small widths\nand end the gesture, and relax two assertions in the paint command count test\nthat depended on the stale spacing.",
          "timestamp": "2026-11-12T13:10:25+08:00",
          "tree_id": "16e99830223bc72a67f6a61f977fcae457a3a825",
          "url": "https://github.com/FlexiKline/FlexiKline/commit/5f59f5aa14db80f9a96031420d16c04bba210f55"
        },
        "date": 1794460800413,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "paint_frame/pan/base/cw7",
            "value": 164.7,
            "range": "±6.1%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/pan/base/cw2",
            "value": 164.4,
            "range": "±7.7%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/base/slow",
            "value": 259.8,
            "range": "±2.6%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/base/fast",
            "value": 357.2,
            "range": "±2.4%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/pan/multi/cw7",
            "value": 385.4,
            "range": "±3.0%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/pan/multi/cw2",
            "value": 504.5,
            "range": "±2.6%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/multi/slow",
            "value": 419.5,
            "range": "±1.8%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/multi/fast",
            "value": 577.5,
            "range": "±0.4%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/zoom/base",
            "value": 94.6,
            "range": "±4.1%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/accurate/base",
            "value": 223.3,
            "range": "±0.1%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/zoom/multi",
            "value": 359.4,
            "range": "±2.8%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/accurate/multi",
            "value": 752.1,
            "range": "±0.5%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/resize/multi",
            "value": 430.7,
            "range": "±3.1%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/candles/hollow/cw2",
            "value": 149.5,
            "range": "±1.7%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/candles/ohlc/cw2",
            "value": 130.4,
            "range": "±3.9%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/candles/line/cw2",
            "value": 86,
            "range": "±1.3%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/scale/base",
            "value": 197.5,
            "range": "±4.3%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/realtime/base",
            "value": 365.5,
            "range": "±3.7%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/startup/base",
            "value": 1429,
            "range": "±0.2%",
            "unit": "us"
          },
          {
            "name": "frame_scenarios/scale/multi",
            "value": 410.3,
            "range": "±0.2%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/realtime/multi",
            "value": 578.3,
            "range": "±0.3%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/startup/multi",
            "value": 1580,
            "range": "±1.3%",
            "unit": "us"
          },
          {
            "name": "frame_scenarios/load/candles-40",
            "value": 196.7,
            "range": "±1.6%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/candles-140",
            "value": 231.6,
            "range": "±2.4%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-0",
            "value": 97.6,
            "range": "±7.5%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-3",
            "value": 218.6,
            "range": "±1.1%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-7",
            "value": 365.3,
            "range": "±0.8%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-14",
            "value": 615,
            "range": "±4.9%",
            "unit": "us/frame"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kangqiao610@gmail.com",
            "name": "Andy.Zhao",
            "username": "kangqiao"
          },
          "committer": {
            "email": "kangqiao610@gmail.com",
            "name": "Andy.Zhao",
            "username": "kangqiao"
          },
          "distinct": true,
          "id": "a088f1447cb28ca26e6e50244747535999277029",
          "message": "feat(flexi_kline): expose latest price label width to indicators\n\nAdd PaintContext.latestPriceLabelWidth and PaintObject.isLatestCandleInView so any indicator can tell whether the candle draws the latest price or the last price. The width is held by CandleBasePaintObject and replaces CandlePaintObject.latestPriceLabelOffsetX.\n\nSplit paintLatestPriceMarkers into paintInViewPriceMark, which returns the label width, and paintOffViewPriceMark, which returns the label rect. offViewPriceLabelRect is now read-only and cleared when offViewPriceMark is hidden.\n\nSize the latest price and the countdown to the wider of the two so a long countdown is not cut off.",
          "timestamp": "2026-11-23T23:54:32+08:00",
          "tree_id": "fd8d963eedd7f816331b75b44a6e29c4cd80700d",
          "url": "https://github.com/FlexiKline/FlexiKline/commit/a088f1447cb28ca26e6e50244747535999277029"
        },
        "date": 1795525399140,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "frame_scenarios/scale/base",
            "value": 200.5,
            "range": "±5.7%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/realtime/base",
            "value": 224.6,
            "range": "±9.0%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/startup/base",
            "value": 2135,
            "range": "±5.4%",
            "unit": "us"
          },
          {
            "name": "frame_scenarios/scale/multi",
            "value": 417.8,
            "range": "±1.0%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/realtime/multi",
            "value": 466.9,
            "range": "±4.0%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/startup/multi",
            "value": 2087,
            "range": "±4.8%",
            "unit": "us"
          },
          {
            "name": "frame_scenarios/load/candles-40",
            "value": 191.6,
            "range": "±9.4%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/candles-140",
            "value": 227.8,
            "range": "±11.7%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-0",
            "value": 104.1,
            "range": "±10.8%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-3",
            "value": 223.8,
            "range": "±11.6%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-7",
            "value": 385.7,
            "range": "±2.7%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-14",
            "value": 628,
            "range": "±8.2%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/zoom/base",
            "value": 99.2,
            "range": "±17.7%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/zoom/multi",
            "value": 365.3,
            "range": "±3.6%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/resize/multi",
            "value": 445.1,
            "range": "±0.9%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/candles/hollow/cw2",
            "value": 160.5,
            "range": "±6.1%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/candles/ohlc/cw2",
            "value": 138.1,
            "range": "±6.5%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/candles/line/cw2",
            "value": 88.5,
            "range": "±7.3%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/pan/base/cw7",
            "value": 166.6,
            "range": "±13.0%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/pan/base/cw2",
            "value": 175.7,
            "range": "±3.6%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/base/slow",
            "value": 263.8,
            "range": "±0.2%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/base/fast",
            "value": 346.9,
            "range": "±4.5%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/pan/multi/cw7",
            "value": 410.9,
            "range": "±0.3%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/pan/multi/cw2",
            "value": 513.2,
            "range": "±4.4%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/multi/slow",
            "value": 428.2,
            "range": "±2.2%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/multi/fast",
            "value": 583.7,
            "range": "±6.0%",
            "unit": "us/frame"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kangqiao610@gmail.com",
            "name": "Andy.Zhao",
            "username": "kangqiao"
          },
          "committer": {
            "email": "kangqiao610@gmail.com",
            "name": "Andy.Zhao",
            "username": "kangqiao"
          },
          "distinct": true,
          "id": "3ec9979e9af13d1f58f1ee8a33ebfc41057f7940",
          "message": "fix(flexi_kline): lay out main pane tips from padding.top and repaint after the tips area changes\n\n- Start main pane tips at padding.top and keep the same padding between the\n  tips and the chart; no tips reserve no area.\n- Order tips rows by the order indicators were added to the main pane instead\n  of zIndex (new MainPaintObject.linkedChildren), so the volume no longer\n  always takes the first row.\n- Repaint the chart once more after a frame that changed the tips area\n  height, so candles, indicator lines and the cross price label no longer\n  drift apart (new read-only MainPaintObject.tipsAreaHeight).\n- Paint the cross line and tooltip after the indicators' cross content.\n- Bump flexi_kline to 2.8.1.",
          "timestamp": "2026-11-26T22:02:00+08:00",
          "tree_id": "efc518a5910afc76684298b811c009f69640e42a",
          "url": "https://github.com/FlexiKline/FlexiKline/commit/3ec9979e9af13d1f58f1ee8a33ebfc41057f7940"
        },
        "date": 1795768793699,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "frame_variants/zoom/base",
            "value": 94.5,
            "range": "±0.7%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/zoom/multi",
            "value": 331.4,
            "range": "±0.2%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/resize/multi",
            "value": 407.9,
            "range": "±1.0%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/candles/hollow/cw2",
            "value": 135.7,
            "range": "±0.5%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/candles/ohlc/cw2",
            "value": 115.2,
            "range": "±0.3%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/candles/line/cw2",
            "value": 85.8,
            "range": "±2.3%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/scale/base",
            "value": 163.5,
            "range": "±7.6%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/realtime/base",
            "value": 203.1,
            "range": "±7.2%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/startup/base",
            "value": 1806,
            "range": "±1.5%",
            "unit": "us"
          },
          {
            "name": "frame_scenarios/scale/multi",
            "value": 383,
            "range": "±0.4%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/realtime/multi",
            "value": 434.7,
            "range": "±0.7%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/startup/multi",
            "value": 1855,
            "range": "±4.2%",
            "unit": "us"
          },
          {
            "name": "frame_scenarios/load/candles-40",
            "value": 171,
            "range": "±2.6%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/candles-140",
            "value": 188.6,
            "range": "±9.0%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-0",
            "value": 77.8,
            "range": "±13.2%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-3",
            "value": 193.5,
            "range": "±3.8%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-7",
            "value": 335.1,
            "range": "±0.1%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-14",
            "value": 572.5,
            "range": "±4.4%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/pan/base/cw7",
            "value": 146,
            "range": "±0.9%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/pan/base/cw2",
            "value": 132.9,
            "range": "±6.8%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/base/slow",
            "value": 218.5,
            "range": "±0.6%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/base/fast",
            "value": 296.3,
            "range": "±1.7%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/pan/multi/cw7",
            "value": 367.8,
            "range": "±1.5%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/pan/multi/cw2",
            "value": 442.5,
            "range": "±1.2%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/multi/slow",
            "value": 400.6,
            "range": "±0.5%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/multi/fast",
            "value": 528.6,
            "range": "±2.6%",
            "unit": "us/frame"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kangqiao610@gmail.com",
            "name": "Andy.Zhao",
            "username": "kangqiao"
          },
          "committer": {
            "email": "kangqiao610@gmail.com",
            "name": "Andy.Zhao",
            "username": "kangqiao"
          },
          "distinct": true,
          "id": "b25ca1bc5dc7dd16722e6fcf2c217506624cd547",
          "message": "fix(flexi_kline): serialize IIndicatorKey with a fixed type prefix and prepare 2.8.2\n\nruntimeType.toString() is shortened in obfuscated and Web release builds, so persisted keys could not be read back and activated indicators were lost on restart. FlexiDrawType gains a readable toString.",
          "timestamp": "2026-11-27T18:09:06+08:00",
          "tree_id": "6498ae8cc87f9f54f769fc2c9d0e47959ba25aef",
          "url": "https://github.com/FlexiKline/FlexiKline/commit/b25ca1bc5dc7dd16722e6fcf2c217506624cd547"
        },
        "date": 1795774480180,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "frame_variants/zoom/base",
            "value": 94.5,
            "range": "±1.4%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/zoom/multi",
            "value": 333.9,
            "range": "±1.6%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/resize/multi",
            "value": 397.2,
            "range": "±3.0%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/candles/hollow/cw2",
            "value": 133.4,
            "range": "±2.5%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/candles/ohlc/cw2",
            "value": 115,
            "range": "±4.6%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/candles/line/cw2",
            "value": 85.6,
            "range": "±2.5%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/pan/base/cw7",
            "value": 145.1,
            "range": "±1.0%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/pan/base/cw2",
            "value": 131.5,
            "range": "±1.7%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/base/slow",
            "value": 218.2,
            "range": "±0.0%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/base/fast",
            "value": 292.6,
            "range": "±3.2%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/pan/multi/cw7",
            "value": 368.4,
            "range": "±1.2%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/pan/multi/cw2",
            "value": 468.6,
            "range": "±3.1%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/multi/slow",
            "value": 410.9,
            "range": "±0.2%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/multi/fast",
            "value": 533.7,
            "range": "±0.9%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/scale/base",
            "value": 155.5,
            "range": "±0.6%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/realtime/base",
            "value": 208.7,
            "range": "±6.0%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/startup/base",
            "value": 1719,
            "range": "±7.7%",
            "unit": "us"
          },
          {
            "name": "frame_scenarios/scale/multi",
            "value": 384,
            "range": "±1.2%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/realtime/multi",
            "value": 432.6,
            "range": "±1.3%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/startup/multi",
            "value": 1693,
            "range": "±13.3%",
            "unit": "us"
          },
          {
            "name": "frame_scenarios/load/candles-40",
            "value": 176.1,
            "range": "±5.8%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/candles-140",
            "value": 211.8,
            "range": "±2.3%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-0",
            "value": 89.2,
            "range": "±0.7%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-3",
            "value": 194.4,
            "range": "±1.2%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-7",
            "value": 334.9,
            "range": "±0.0%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-14",
            "value": 585.8,
            "range": "±0.4%",
            "unit": "us/frame"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kangqiao610@gmail.com",
            "name": "Andy.Zhao",
            "username": "kangqiao"
          },
          "committer": {
            "email": "kangqiao610@gmail.com",
            "name": "Andy.Zhao",
            "username": "kangqiao"
          },
          "distinct": true,
          "id": "938cdc95cfb44fb072a381b82d2784f7fa7b1728",
          "message": "fix(flexi_kline): handle indicator taps before draw object selection and prepare 2.8.3\n\nIn Prepared, and in Exited with allowSelectWhenExit, a tap on an indicator\ncontrol such as the off-view latest price label is handled first, so it is\nno longer swallowed by a draw object with a large hit area.",
          "timestamp": "2026-11-30T14:46:24+08:00",
          "tree_id": "18d14b44705de81eb181635714c47b94cde9581d",
          "url": "https://github.com/FlexiKline/FlexiKline/commit/938cdc95cfb44fb072a381b82d2784f7fa7b1728"
        },
        "date": 1796023596195,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "frame_variants/zoom/base",
            "value": 111.9,
            "range": "±7.7%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/zoom/multi",
            "value": 379.4,
            "range": "±7.5%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/resize/multi",
            "value": 438.6,
            "range": "±7.0%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/candles/hollow/cw2",
            "value": 172.2,
            "range": "±4.0%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/candles/ohlc/cw2",
            "value": 144.9,
            "range": "±2.4%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/candles/line/cw2",
            "value": 95.7,
            "range": "±11.6%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/pan/base/cw7",
            "value": 175.5,
            "range": "±16.0%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/pan/base/cw2",
            "value": 185.1,
            "range": "±1.7%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/base/slow",
            "value": 267.6,
            "range": "±2.3%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/base/fast",
            "value": 375.2,
            "range": "±1.5%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/pan/multi/cw7",
            "value": 419.4,
            "range": "±5.7%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/pan/multi/cw2",
            "value": 525.3,
            "range": "±7.3%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/multi/slow",
            "value": 444.7,
            "range": "±1.7%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/multi/fast",
            "value": 634.9,
            "range": "±0.2%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/scale/base",
            "value": 209.4,
            "range": "±1.8%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/realtime/base",
            "value": 247.7,
            "range": "±6.3%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/startup/base",
            "value": 2175,
            "range": "±2.8%",
            "unit": "us"
          },
          {
            "name": "frame_scenarios/scale/multi",
            "value": 428.8,
            "range": "±2.1%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/realtime/multi",
            "value": 478.1,
            "range": "±8.6%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/startup/multi",
            "value": 2100,
            "range": "±13.4%",
            "unit": "us"
          },
          {
            "name": "frame_scenarios/load/candles-40",
            "value": 201.9,
            "range": "±1.4%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/candles-140",
            "value": 227.9,
            "range": "±7.6%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-0",
            "value": 105.6,
            "range": "±4.5%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-3",
            "value": 237.5,
            "range": "±3.1%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-7",
            "value": 393.7,
            "range": "±4.8%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-14",
            "value": 664,
            "range": "±2.3%",
            "unit": "us/frame"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kangqiao610@gmail.com",
            "name": "Andy.Zhao",
            "username": "kangqiao"
          },
          "committer": {
            "email": "kangqiao610@gmail.com",
            "name": "Andy.Zhao",
            "username": "kangqiao"
          },
          "distinct": true,
          "id": "678e7684b7412ec65dc4b1dd5955d41e4ebf2fe1",
          "message": "docs(benchmark): add 2.7.2 to 2.8.4 on-device results\n\nPass --no-dds to flutter drive in trace mode so traceAction can reach the VM Service.",
          "timestamp": "2026-12-06T22:14:59+08:00",
          "tree_id": "f2711552a9cefa77f3e165538dc9984ee352f951",
          "url": "https://github.com/FlexiKline/FlexiKline/commit/678e7684b7412ec65dc4b1dd5955d41e4ebf2fe1"
        },
        "date": 1796569338786,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "frame_variants/zoom/base",
            "value": 172.4,
            "range": "±2.4%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/zoom/multi",
            "value": 551.7,
            "range": "±4.2%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/resize/multi",
            "value": 662.2,
            "range": "±2.0%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/candles/hollow/cw2",
            "value": 260.5,
            "range": "±2.6%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/candles/ohlc/cw2",
            "value": 216.7,
            "range": "±7.3%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/candles/line/cw2",
            "value": 140.3,
            "range": "±1.1%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/pan/base/cw7",
            "value": 238,
            "range": "±3.7%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/pan/base/cw2",
            "value": 265,
            "range": "±2.7%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/base/slow",
            "value": 373.8,
            "range": "±2.1%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/base/fast",
            "value": 550.2,
            "range": "±3.3%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/pan/multi/cw7",
            "value": 607.5,
            "range": "±2.2%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/pan/multi/cw2",
            "value": 777.9,
            "range": "±1.3%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/multi/slow",
            "value": 631.8,
            "range": "±5.8%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/multi/fast",
            "value": 906.3,
            "range": "±2.3%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/scale/base",
            "value": 274.9,
            "range": "±4.8%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/realtime/base",
            "value": 321.8,
            "range": "±0.3%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/startup/base",
            "value": 3208,
            "range": "±7.1%",
            "unit": "us"
          },
          {
            "name": "frame_scenarios/scale/multi",
            "value": 642.4,
            "range": "±0.2%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/realtime/multi",
            "value": 686,
            "range": "±4.1%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/startup/multi",
            "value": 2792,
            "range": "±7.3%",
            "unit": "us"
          },
          {
            "name": "frame_scenarios/load/candles-40",
            "value": 257.6,
            "range": "±1.7%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/candles-140",
            "value": 310.9,
            "range": "±6.6%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-0",
            "value": 151.1,
            "range": "±0.9%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-3",
            "value": 341.4,
            "range": "±1.3%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-7",
            "value": 564.6,
            "range": "±8.4%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-14",
            "value": 923.8,
            "range": "±4.0%",
            "unit": "us/frame"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kangqiao610@gmail.com",
            "name": "Andy.Zhao",
            "username": "kangqiao"
          },
          "committer": {
            "email": "kangqiao610@gmail.com",
            "name": "Andy.Zhao",
            "username": "kangqiao"
          },
          "distinct": true,
          "id": "494b73b29e9bf13b1d043a7ef531ebb5dbf0651d",
          "message": "fix(flexi_kline): ignore pointer events after the gesture detector unmounts and prepare 2.8.5\n\nUnmounting does not cancel a pointer: the Listener keeps receiving its\nlater events along the cached hit-test path. The touch detector read\nState.context for the hit slop on such a late move and crashed; it now\nskips late moves, and a late lift no longer drives a disposed controller\nwhile still finishing the drag when the controller is alive.\n\nThe non-touch detector has no pointer-up handler and its recognizers die\nwith it, so it now cancels an unfinished PaintObject drag in dispose\ninstead of leaving the controller locked, and removes its keyboard focus\nlisteners and disposes the cursor notifier.\n\nDisposing a detector only clears moveToPositionCallback when it is still\nits own, so a replacement detector on the same controller keeps it.",
          "timestamp": "2026-12-11T15:49:27+08:00",
          "tree_id": "5f534aa75a38f162526e1abc60f652b5cf3e1b69",
          "url": "https://github.com/FlexiKline/FlexiKline/commit/494b73b29e9bf13b1d043a7ef531ebb5dbf0651d"
        },
        "date": 1796976165809,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "frame_variants/zoom/base",
            "value": 164.8,
            "range": "±0.0%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/zoom/multi",
            "value": 568.9,
            "range": "±0.3%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/resize/multi",
            "value": 652.3,
            "range": "±1.6%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/candles/hollow/cw2",
            "value": 240.4,
            "range": "±3.3%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/candles/ohlc/cw2",
            "value": 209.9,
            "range": "±1.2%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/candles/line/cw2",
            "value": 134.8,
            "range": "±0.6%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/pan/base/cw7",
            "value": 227.9,
            "range": "±6.4%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/pan/base/cw2",
            "value": 256.7,
            "range": "±4.4%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/base/slow",
            "value": 373.5,
            "range": "±1.4%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/base/fast",
            "value": 508.2,
            "range": "±6.6%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/pan/multi/cw7",
            "value": 600.7,
            "range": "±3.7%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/pan/multi/cw2",
            "value": 753.1,
            "range": "±2.6%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/multi/slow",
            "value": 597.5,
            "range": "±5.6%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/multi/fast",
            "value": 883.4,
            "range": "±1.2%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/scale/base",
            "value": 268.8,
            "range": "±10.9%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/realtime/base",
            "value": 301.7,
            "range": "±2.2%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/startup/base",
            "value": 3251,
            "range": "±10.6%",
            "unit": "us"
          },
          {
            "name": "frame_scenarios/scale/multi",
            "value": 610,
            "range": "±4.1%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/realtime/multi",
            "value": 660.3,
            "range": "±0.2%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/startup/multi",
            "value": 2633,
            "range": "±9.8%",
            "unit": "us"
          },
          {
            "name": "frame_scenarios/load/candles-40",
            "value": 245.7,
            "range": "±2.4%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/candles-140",
            "value": 297.9,
            "range": "±0.3%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-0",
            "value": 143.6,
            "range": "±3.8%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-3",
            "value": 321.4,
            "range": "±0.1%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-7",
            "value": 570.7,
            "range": "±1.0%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-14",
            "value": 890.4,
            "range": "±0.7%",
            "unit": "us/frame"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kangqiao610@gmail.com",
            "name": "Andy.Zhao",
            "username": "kangqiao"
          },
          "committer": {
            "email": "kangqiao610@gmail.com",
            "name": "Andy.Zhao",
            "username": "kangqiao"
          },
          "distinct": true,
          "id": "c53638a25b87271bf41004a1008dbe1295dcc5e4",
          "message": "docs(readme): add pub badges for all four packages\n\nDispose the controller before the test body ends in candle_indicator_test so the countdown timer is not pending on Flutter 3.41.0, and merge redundant candle tests.",
          "timestamp": "2026-12-15T23:18:12+08:00",
          "tree_id": "7f56ea358c8b26c7ff2403f941743a7665d5c21d",
          "url": "https://github.com/FlexiKline/FlexiKline/commit/c53638a25b87271bf41004a1008dbe1295dcc5e4"
        },
        "date": 1797348577541,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "frame_variants/zoom/base",
            "value": 67.1,
            "range": "±0.1%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/zoom/multi",
            "value": 323,
            "range": "±12.7%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/resize/multi",
            "value": 361.1,
            "range": "±7.7%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/candles/hollow/cw2",
            "value": 128.7,
            "range": "±1.7%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/candles/ohlc/cw2",
            "value": 101.1,
            "range": "±1.1%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/candles/line/cw2",
            "value": 43.7,
            "range": "±5.5%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/pan/base/cw7",
            "value": 144.1,
            "range": "±8.9%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/pan/base/cw2",
            "value": 138.9,
            "range": "±6.0%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/base/slow",
            "value": 164.7,
            "range": "±3.9%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/base/fast",
            "value": 304.4,
            "range": "±10.1%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/pan/multi/cw7",
            "value": 415.3,
            "range": "±3.4%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/pan/multi/cw2",
            "value": 494.3,
            "range": "±1.7%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/multi/slow",
            "value": 316.8,
            "range": "±3.9%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/multi/fast",
            "value": 491.2,
            "range": "±5.6%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/scale/base",
            "value": 169.3,
            "range": "±3.7%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/realtime/base",
            "value": 184.4,
            "range": "±10.1%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/startup/base",
            "value": 2529,
            "range": "±4.8%",
            "unit": "us"
          },
          {
            "name": "frame_scenarios/scale/multi",
            "value": 397.7,
            "range": "±6.5%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/realtime/multi",
            "value": 436.4,
            "range": "±4.6%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/startup/multi",
            "value": 2163,
            "range": "±21.9%",
            "unit": "us"
          },
          {
            "name": "frame_scenarios/load/candles-40",
            "value": 58.6,
            "range": "±13.0%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/candles-140",
            "value": 91.8,
            "range": "±5.6%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-0",
            "value": 48.6,
            "range": "±4.7%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-3",
            "value": 172,
            "range": "±10.3%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-7",
            "value": 337.7,
            "range": "±1.3%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-14",
            "value": 625.4,
            "range": "±1.5%",
            "unit": "us/frame"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kangqiao610@gmail.com",
            "name": "Andy.Zhao",
            "username": "kangqiao"
          },
          "committer": {
            "email": "kangqiao610@gmail.com",
            "name": "Andy.Zhao",
            "username": "kangqiao"
          },
          "distinct": true,
          "id": "bb9ba86f490656657ff0dabcff00170298b749ec",
          "message": "fix(cross): show neutral --% when change or range rate is not finite\n\nRequire flexi_formatter ^2.1.0, where double.d returns null for NaN and\ninfinity, so the default tooltip no longer throws FormatException when the\nopen or the previous close is 0. Zero and unrepresentable values use the\nneutral tooltip text color. changeRateDecimal returns null instead of\nthrowing on a zero open.\n\nHandle the nullable double.d in the VOLMA tick formatters and bump\nflexi_kline_indicators to 2.9.1.",
          "timestamp": "2026-12-23T16:15:45+08:00",
          "tree_id": "2b85ddb57d96d78288628ad5386a7370c55ea7d5",
          "url": "https://github.com/FlexiKline/FlexiKline/commit/bb9ba86f490656657ff0dabcff00170298b749ec"
        },
        "date": 1798014778666,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "frame_variants/zoom/base",
            "value": 50.3,
            "range": "±3.2%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/zoom/multi",
            "value": 279.9,
            "range": "±2.0%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/resize/multi",
            "value": 290.3,
            "range": "±11.9%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/candles/hollow/cw2",
            "value": 89,
            "range": "±8.2%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/candles/ohlc/cw2",
            "value": 69,
            "range": "±5.5%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/candles/line/cw2",
            "value": 35.8,
            "range": "±14.8%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/scale/base",
            "value": 113.7,
            "range": "±25.9%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/realtime/base",
            "value": 159,
            "range": "±15.2%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/startup/base",
            "value": 1761,
            "range": "±15.1%",
            "unit": "us"
          },
          {
            "name": "frame_scenarios/scale/multi",
            "value": 314.1,
            "range": "±0.1%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/realtime/multi",
            "value": 362.4,
            "range": "±5.3%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/startup/multi",
            "value": 1806,
            "range": "±3.8%",
            "unit": "us"
          },
          {
            "name": "frame_scenarios/load/candles-40",
            "value": 46.5,
            "range": "±3.9%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/candles-140",
            "value": 68.5,
            "range": "±2.3%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/candles-400",
            "value": 110,
            "range": "±4.7%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-0",
            "value": 39.8,
            "range": "±0.5%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-3",
            "value": 143.3,
            "range": "±2.3%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-7",
            "value": 276.7,
            "range": "±0.1%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-14",
            "value": 504.6,
            "range": "±0.4%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/pan/base/cw7",
            "value": 105.8,
            "range": "±2.9%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/pan/base/cw2",
            "value": 87.8,
            "range": "±6.2%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/base/slow",
            "value": 105.1,
            "range": "±2.2%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/base/fast",
            "value": 198.7,
            "range": "±5.2%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/pan/multi/cw7",
            "value": 296.4,
            "range": "±5.1%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/pan/multi/cw2",
            "value": 392.6,
            "range": "±4.4%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/multi/slow",
            "value": 243.8,
            "range": "±5.8%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/multi/fast",
            "value": 378.8,
            "range": "±5.6%",
            "unit": "us/frame"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kangqiao610@gmail.com",
            "name": "Andy.Zhao",
            "username": "kangqiao"
          },
          "committer": {
            "email": "kangqiao610@gmail.com",
            "name": "Andy.Zhao",
            "username": "kangqiao"
          },
          "distinct": true,
          "id": "80cf30af1960da7293f0dff50aa81e1d490a4a1c",
          "message": "chore(release): prepare flexi_kline 2.9.2 and flexi_painting 0.3.1",
          "timestamp": "2026-12-25T16:33:46+08:00",
          "tree_id": "86e3ac9ac2d0e38b2a6cdf03283a341ca02657f0",
          "url": "https://github.com/FlexiKline/FlexiKline/commit/80cf30af1960da7293f0dff50aa81e1d490a4a1c"
        },
        "date": 1798291736182,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "frame_variants/zoom/base",
            "value": 52.1,
            "range": "±1.2%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/zoom/multi",
            "value": 281.6,
            "range": "±0.9%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/resize/multi",
            "value": 294,
            "range": "±2.9%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/candles/hollow/cw2",
            "value": 89.1,
            "range": "±6.5%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/candles/ohlc/cw2",
            "value": 70.3,
            "range": "±9.1%",
            "unit": "us/frame"
          },
          {
            "name": "frame_variants/candles/line/cw2",
            "value": 38.5,
            "range": "±3.9%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/scale/base",
            "value": 118.3,
            "range": "±3.0%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/realtime/base",
            "value": 160.6,
            "range": "±0.6%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/startup/base",
            "value": 1807,
            "range": "±14.4%",
            "unit": "us"
          },
          {
            "name": "frame_scenarios/scale/multi",
            "value": 318.1,
            "range": "±1.2%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/realtime/multi",
            "value": 377.5,
            "range": "±1.2%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/startup/multi",
            "value": 1718,
            "range": "±7.9%",
            "unit": "us"
          },
          {
            "name": "frame_scenarios/load/candles-40",
            "value": 47.5,
            "range": "±0.8%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/candles-140",
            "value": 63.9,
            "range": "±4.7%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/candles-400",
            "value": 115.1,
            "range": "±0.2%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-0",
            "value": 37.7,
            "range": "±19.4%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-3",
            "value": 139,
            "range": "±4.9%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-7",
            "value": 275.3,
            "range": "±3.2%",
            "unit": "us/frame"
          },
          {
            "name": "frame_scenarios/load/indicators-14",
            "value": 519.1,
            "range": "±2.3%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/pan/base/cw7",
            "value": 105.3,
            "range": "±15.2%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/pan/base/cw2",
            "value": 88.4,
            "range": "±7.1%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/base/slow",
            "value": 102.9,
            "range": "±6.8%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/base/fast",
            "value": 201.4,
            "range": "±2.6%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/pan/multi/cw7",
            "value": 312.1,
            "range": "±6.1%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/pan/multi/cw2",
            "value": 405,
            "range": "±2.2%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/multi/slow",
            "value": 243,
            "range": "±7.8%",
            "unit": "us/frame"
          },
          {
            "name": "paint_frame/cross/multi/fast",
            "value": 393.8,
            "range": "±1.0%",
            "unit": "us/frame"
          }
        ]
      }
    ],
    "L1 speedup vs previous release (x)": [
      {
        "commit": {
          "author": {
            "name": "Andy.Zhao",
            "username": "kangqiao",
            "email": "kangqiao610@gmail.com"
          },
          "committer": {
            "name": "Andy.Zhao",
            "username": "kangqiao",
            "email": "kangqiao610@gmail.com"
          },
          "id": "3eb8b96a970a2c9d194b8c148ace75aa708201b4",
          "message": "refactor(demo): make KlineState base interface-only, inject config factories via mixin\n\n- Rename MyKlineStateBase to KlineStateBase; turn createFlexiKlineConfig /\n  createIndicatorConfig into abstract methods, with concrete My* overrides\n  injected by MyKlineDataCenterMixin\n- Add framework BaseIndicatorConfig (IIndicatorConfig + ChangeNotifier skeleton)\n  in configuration.dart; drop the local demo copy and have\n  MyKlineIndicatorConfig extend the framework base with MyKlineStorageMixin\n- Unify MyKlineStorage into a mixin (MyKlineStorageMixin), remove the redundant\n  abstract class\n- Add customTooltips extension point in KlineStateBase and wire up\n  onCrossCustomTooltip in initState\n- Streamline related comments and copy",
          "timestamp": "2026-10-07T01:45:48Z",
          "url": "https://github.com/FlexiKline/FlexiKline/commit/3eb8b96a970a2c9d194b8c148ace75aa708201b4"
        },
        "date": 1792852783850,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "paint_frame/pan/base/cw7",
            "value": 1,
            "unit": "x"
          },
          {
            "name": "paint_frame/pan/base/cw2",
            "value": 1.01,
            "unit": "x"
          },
          {
            "name": "paint_frame/cross/base/slow",
            "value": 1.1,
            "unit": "x"
          },
          {
            "name": "paint_frame/cross/base/fast",
            "value": 1.03,
            "unit": "x"
          },
          {
            "name": "paint_frame/pan/multi/cw7",
            "value": 1.06,
            "unit": "x"
          },
          {
            "name": "paint_frame/pan/multi/cw2",
            "value": 1.1,
            "unit": "x"
          },
          {
            "name": "paint_frame/cross/multi/slow",
            "value": 1.08,
            "unit": "x"
          },
          {
            "name": "paint_frame/cross/multi/fast",
            "value": 1.16,
            "unit": "x"
          },
          {
            "name": "frame_variants/zoom/base",
            "value": 1.04,
            "unit": "x"
          },
          {
            "name": "frame_variants/accurate/base",
            "value": 1.06,
            "unit": "x"
          },
          {
            "name": "frame_variants/zoom/multi",
            "value": 1.06,
            "unit": "x"
          },
          {
            "name": "frame_variants/accurate/multi",
            "value": 1.1,
            "unit": "x"
          },
          {
            "name": "frame_variants/resize/multi",
            "value": 1.08,
            "unit": "x"
          },
          {
            "name": "frame_variants/candles/hollow/cw2",
            "value": 1.07,
            "unit": "x"
          },
          {
            "name": "frame_variants/candles/ohlc/cw2",
            "value": 1.13,
            "unit": "x"
          },
          {
            "name": "frame_variants/candles/line/cw2",
            "value": 1.13,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/scale/base",
            "value": 1.02,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/realtime/base",
            "value": 0.97,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/startup/base",
            "value": 0.77,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/scale/multi",
            "value": 1.01,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/realtime/multi",
            "value": 1.01,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/startup/multi",
            "value": 1.07,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/candles-40",
            "value": 1.01,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/candles-140",
            "value": 1.01,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/candles-400",
            "value": 1.03,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/indicators-0",
            "value": 0.99,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/indicators-3",
            "value": 1.04,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/indicators-7",
            "value": 1.08,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/indicators-14",
            "value": 1.14,
            "unit": "x"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Andy.Zhao",
            "username": "kangqiao",
            "email": "kangqiao610@gmail.com"
          },
          "committer": {
            "name": "Andy.Zhao",
            "username": "kangqiao",
            "email": "kangqiao610@gmail.com"
          },
          "id": "1fed366e4b8ad8760bd5903c40c53cd70637969f",
          "message": "chore(release): prepare flexi_kline 2.6.0",
          "timestamp": "2026-10-13T08:56:14Z",
          "url": "https://github.com/FlexiKline/FlexiKline/commit/1fed366e4b8ad8760bd5903c40c53cd70637969f"
        },
        "date": 1792853162696,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "paint_frame/pan/base/cw7",
            "value": 2.33,
            "unit": "x"
          },
          {
            "name": "paint_frame/pan/base/cw2",
            "value": 2.79,
            "unit": "x"
          },
          {
            "name": "paint_frame/cross/base/slow",
            "value": 1.42,
            "unit": "x"
          },
          {
            "name": "paint_frame/cross/base/fast",
            "value": 1.08,
            "unit": "x"
          },
          {
            "name": "paint_frame/pan/multi/cw7",
            "value": 1.58,
            "unit": "x"
          },
          {
            "name": "paint_frame/pan/multi/cw2",
            "value": 1.6,
            "unit": "x"
          },
          {
            "name": "paint_frame/cross/multi/slow",
            "value": 1.31,
            "unit": "x"
          },
          {
            "name": "paint_frame/cross/multi/fast",
            "value": 1.11,
            "unit": "x"
          },
          {
            "name": "frame_variants/zoom/base",
            "value": 3.53,
            "unit": "x"
          },
          {
            "name": "frame_variants/accurate/base",
            "value": 1.84,
            "unit": "x"
          },
          {
            "name": "frame_variants/zoom/multi",
            "value": 1.59,
            "unit": "x"
          },
          {
            "name": "frame_variants/accurate/multi",
            "value": 1.21,
            "unit": "x"
          },
          {
            "name": "frame_variants/resize/multi",
            "value": 1.48,
            "unit": "x"
          },
          {
            "name": "frame_variants/candles/hollow/cw2",
            "value": 2.9,
            "unit": "x"
          },
          {
            "name": "frame_variants/candles/ohlc/cw2",
            "value": 3.37,
            "unit": "x"
          },
          {
            "name": "frame_variants/candles/line/cw2",
            "value": 3.56,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/scale/base",
            "value": 2.05,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/realtime/base",
            "value": 1.63,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/startup/base",
            "value": 0.66,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/scale/multi",
            "value": 1.46,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/realtime/multi",
            "value": 1.31,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/startup/multi",
            "value": 0.99,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/candles-40",
            "value": 3.62,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/candles-140",
            "value": 3.49,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/candles-400",
            "value": 3.96,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/indicators-0",
            "value": 4.28,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/indicators-3",
            "value": 2.07,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/indicators-7",
            "value": 1.55,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/indicators-14",
            "value": 1.33,
            "unit": "x"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kangqiao610@gmail.com",
            "name": "Andy.Zhao",
            "username": "kangqiao"
          },
          "committer": {
            "email": "kangqiao610@gmail.com",
            "name": "Andy.Zhao",
            "username": "kangqiao"
          },
          "distinct": true,
          "id": "d181774ffd663bae4f47832c6e04b69143a5f6b8",
          "message": "docs: refresh READMEs with features, performance table and benchmark index",
          "timestamp": "2026-10-24T22:20:05+08:00",
          "tree_id": "7789f0cda02680dfe0fff0bc8f3ced1715d64568",
          "url": "https://github.com/FlexiKline/FlexiKline/commit/d181774ffd663bae4f47832c6e04b69143a5f6b8"
        },
        "date": 1792853825861,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "paint_frame/pan/base/cw7",
            "value": 0.98,
            "unit": "x"
          },
          {
            "name": "paint_frame/pan/base/cw2",
            "value": 0.98,
            "unit": "x"
          },
          {
            "name": "paint_frame/cross/base/slow",
            "value": 0.97,
            "unit": "x"
          },
          {
            "name": "paint_frame/cross/base/fast",
            "value": 0.98,
            "unit": "x"
          },
          {
            "name": "paint_frame/pan/multi/cw7",
            "value": 0.99,
            "unit": "x"
          },
          {
            "name": "paint_frame/pan/multi/cw2",
            "value": 1.01,
            "unit": "x"
          },
          {
            "name": "paint_frame/cross/multi/slow",
            "value": 0.99,
            "unit": "x"
          },
          {
            "name": "paint_frame/cross/multi/fast",
            "value": 1,
            "unit": "x"
          },
          {
            "name": "frame_variants/zoom/base",
            "value": 0.98,
            "unit": "x"
          },
          {
            "name": "frame_variants/accurate/base",
            "value": 1.01,
            "unit": "x"
          },
          {
            "name": "frame_variants/zoom/multi",
            "value": 0.97,
            "unit": "x"
          },
          {
            "name": "frame_variants/accurate/multi",
            "value": 1.01,
            "unit": "x"
          },
          {
            "name": "frame_variants/resize/multi",
            "value": 1.02,
            "unit": "x"
          },
          {
            "name": "frame_variants/candles/hollow/cw2",
            "value": 0.99,
            "unit": "x"
          },
          {
            "name": "frame_variants/candles/ohlc/cw2",
            "value": 1.01,
            "unit": "x"
          },
          {
            "name": "frame_variants/candles/line/cw2",
            "value": 0.95,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/scale/base",
            "value": 0.99,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/realtime/base",
            "value": 1.01,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/startup/base",
            "value": 0.81,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/scale/multi",
            "value": 1,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/realtime/multi",
            "value": 1.02,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/startup/multi",
            "value": 0.97,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/candles-40",
            "value": 1,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/candles-140",
            "value": 0.98,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/candles-400",
            "value": 1,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/indicators-0",
            "value": 0.99,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/indicators-3",
            "value": 1.01,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/indicators-7",
            "value": 1,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/indicators-14",
            "value": 1,
            "unit": "x"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kangqiao610@gmail.com",
            "name": "Andy.Zhao",
            "username": "kangqiao"
          },
          "committer": {
            "email": "kangqiao610@gmail.com",
            "name": "Andy.Zhao",
            "username": "kangqiao"
          },
          "distinct": true,
          "id": "c02e461404a6141531875047879e019293262ba8",
          "message": "chore(release): prepare 2.7.0 release\n\nUpdate the install examples to ^2.7.0, refresh the README performance table with the 2.7.0 on-device results, publish the 2026-11-04 benchmark session and add the missing FlexiNum.divSafe fix to the changelog.",
          "timestamp": "2026-11-04T13:21:00+08:00",
          "tree_id": "a708c07d8177e4b4b2ff7a2d215fd6c2b0cc7cdc",
          "url": "https://github.com/FlexiKline/FlexiKline/commit/c02e461404a6141531875047879e019293262ba8"
        },
        "date": 1793777411599,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "paint_frame/pan/base/cw7",
            "value": 0.97,
            "unit": "x"
          },
          {
            "name": "paint_frame/pan/base/cw2",
            "value": 0.97,
            "unit": "x"
          },
          {
            "name": "paint_frame/cross/base/slow",
            "value": 0.98,
            "unit": "x"
          },
          {
            "name": "paint_frame/cross/base/fast",
            "value": 1.06,
            "unit": "x"
          },
          {
            "name": "paint_frame/pan/multi/cw7",
            "value": 1.01,
            "unit": "x"
          },
          {
            "name": "paint_frame/pan/multi/cw2",
            "value": 1.06,
            "unit": "x"
          },
          {
            "name": "paint_frame/cross/multi/slow",
            "value": 1.02,
            "unit": "x"
          },
          {
            "name": "paint_frame/cross/multi/fast",
            "value": 0.99,
            "unit": "x"
          },
          {
            "name": "frame_variants/zoom/base",
            "value": 1.14,
            "unit": "x"
          },
          {
            "name": "frame_variants/accurate/base",
            "value": 1.08,
            "unit": "x"
          },
          {
            "name": "frame_variants/zoom/multi",
            "value": 1.07,
            "unit": "x"
          },
          {
            "name": "frame_variants/accurate/multi",
            "value": 1.02,
            "unit": "x"
          },
          {
            "name": "frame_variants/resize/multi",
            "value": 1,
            "unit": "x"
          },
          {
            "name": "frame_variants/candles/hollow/cw2",
            "value": 1,
            "unit": "x"
          },
          {
            "name": "frame_variants/candles/ohlc/cw2",
            "value": 0.99,
            "unit": "x"
          },
          {
            "name": "frame_variants/candles/line/cw2",
            "value": 0.94,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/scale/base",
            "value": 0.95,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/realtime/base",
            "value": 0.99,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/startup/base",
            "value": 0.95,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/scale/multi",
            "value": 1.06,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/realtime/multi",
            "value": 1.06,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/startup/multi",
            "value": 0.98,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/candles-40",
            "value": 1.02,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/candles-140",
            "value": 0.96,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/candles-400",
            "value": 1.01,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/indicators-0",
            "value": 0.86,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/indicators-3",
            "value": 1.07,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/indicators-7",
            "value": 1.07,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/indicators-14",
            "value": 1.06,
            "unit": "x"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kangqiao610@gmail.com",
            "name": "Andy.Zhao",
            "username": "kangqiao"
          },
          "committer": {
            "email": "kangqiao610@gmail.com",
            "name": "Andy.Zhao",
            "username": "kangqiao"
          },
          "distinct": true,
          "id": "9854f4873b450959c87991083eb5a1a513993e3e",
          "message": "chore(release): prepare 2.7.1 release",
          "timestamp": "2026-11-06T18:46:01+08:00",
          "tree_id": "5f4324cb6e4339c0acb9e864967b4e45cc3bf2b4",
          "url": "https://github.com/FlexiKline/FlexiKline/commit/9854f4873b450959c87991083eb5a1a513993e3e"
        },
        "date": 1793963380358,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "paint_frame/pan/base/cw7",
            "value": 1.03,
            "unit": "x"
          },
          {
            "name": "paint_frame/pan/base/cw2",
            "value": 1.02,
            "unit": "x"
          },
          {
            "name": "paint_frame/cross/base/slow",
            "value": 1,
            "unit": "x"
          },
          {
            "name": "paint_frame/cross/base/fast",
            "value": 0.94,
            "unit": "x"
          },
          {
            "name": "paint_frame/pan/multi/cw7",
            "value": 0.97,
            "unit": "x"
          },
          {
            "name": "paint_frame/pan/multi/cw2",
            "value": 0.99,
            "unit": "x"
          },
          {
            "name": "paint_frame/cross/multi/slow",
            "value": 0.97,
            "unit": "x"
          },
          {
            "name": "paint_frame/cross/multi/fast",
            "value": 0.97,
            "unit": "x"
          },
          {
            "name": "frame_variants/zoom/base",
            "value": 1,
            "unit": "x"
          },
          {
            "name": "frame_variants/accurate/base",
            "value": 0.99,
            "unit": "x"
          },
          {
            "name": "frame_variants/zoom/multi",
            "value": 0.99,
            "unit": "x"
          },
          {
            "name": "frame_variants/accurate/multi",
            "value": 1.03,
            "unit": "x"
          },
          {
            "name": "frame_variants/resize/multi",
            "value": 1.01,
            "unit": "x"
          },
          {
            "name": "frame_variants/candles/hollow/cw2",
            "value": 1.03,
            "unit": "x"
          },
          {
            "name": "frame_variants/candles/ohlc/cw2",
            "value": 1.02,
            "unit": "x"
          },
          {
            "name": "frame_variants/candles/line/cw2",
            "value": 1.03,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/scale/base",
            "value": 1.03,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/realtime/base",
            "value": 1.01,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/startup/base",
            "value": 1.03,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/scale/multi",
            "value": 1,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/realtime/multi",
            "value": 1.01,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/startup/multi",
            "value": 1,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/candles-40",
            "value": 0.97,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/candles-140",
            "value": 1.03,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/candles-400",
            "value": 1.02,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/indicators-0",
            "value": 0.98,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/indicators-3",
            "value": 1,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/indicators-7",
            "value": 1.01,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/indicators-14",
            "value": 0.97,
            "unit": "x"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kangqiao610@gmail.com",
            "name": "Andy.Zhao",
            "username": "kangqiao"
          },
          "committer": {
            "email": "kangqiao610@gmail.com",
            "name": "Andy.Zhao",
            "username": "kangqiao"
          },
          "distinct": true,
          "id": "5f59f5aa14db80f9a96031420d16c04bba210f55",
          "message": "fix(core): round derived candle spacing by the live width\n\nThe number of spacing parts was clamped by the saved SettingConfig.candleWidth,\nwhich only syncs when a zoom gesture ends. While zooming from a small width the\nspacing used stale parts, and on release it jumped to the value for the live\nwidth without paintDxOffset following, so the content under the focal point\nmoved.\n\nClamp the parts by the live candle width so the spacing is the same before and\nafter the gesture ends. Add regression cases that start zooming at small widths\nand end the gesture, and relax two assertions in the paint command count test\nthat depended on the stale spacing.",
          "timestamp": "2026-11-12T13:10:25+08:00",
          "tree_id": "16e99830223bc72a67f6a61f977fcae457a3a825",
          "url": "https://github.com/FlexiKline/FlexiKline/commit/5f59f5aa14db80f9a96031420d16c04bba210f55"
        },
        "date": 1794460802219,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "paint_frame/pan/base/cw7",
            "value": 0.97,
            "unit": "x"
          },
          {
            "name": "paint_frame/pan/base/cw2",
            "value": 1.05,
            "unit": "x"
          },
          {
            "name": "paint_frame/cross/base/slow",
            "value": 0.99,
            "unit": "x"
          },
          {
            "name": "paint_frame/cross/base/fast",
            "value": 0.97,
            "unit": "x"
          },
          {
            "name": "paint_frame/pan/multi/cw7",
            "value": 0.99,
            "unit": "x"
          },
          {
            "name": "paint_frame/pan/multi/cw2",
            "value": 1.08,
            "unit": "x"
          },
          {
            "name": "paint_frame/cross/multi/slow",
            "value": 0.99,
            "unit": "x"
          },
          {
            "name": "paint_frame/cross/multi/fast",
            "value": 0.99,
            "unit": "x"
          },
          {
            "name": "frame_variants/zoom/base",
            "value": 0.97,
            "unit": "x"
          },
          {
            "name": "frame_variants/accurate/base",
            "value": 0.96,
            "unit": "x"
          },
          {
            "name": "frame_variants/zoom/multi",
            "value": 1.04,
            "unit": "x"
          },
          {
            "name": "frame_variants/accurate/multi",
            "value": 0.98,
            "unit": "x"
          },
          {
            "name": "frame_variants/resize/multi",
            "value": 1,
            "unit": "x"
          },
          {
            "name": "frame_variants/candles/hollow/cw2",
            "value": 1.06,
            "unit": "x"
          },
          {
            "name": "frame_variants/candles/ohlc/cw2",
            "value": 1.06,
            "unit": "x"
          },
          {
            "name": "frame_variants/candles/line/cw2",
            "value": 1.02,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/scale/base",
            "value": 1.09,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/realtime/base",
            "value": 0.98,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/startup/base",
            "value": 0.99,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/scale/multi",
            "value": 1.07,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/realtime/multi",
            "value": 0.97,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/startup/multi",
            "value": 1.02,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/candles-40",
            "value": 0.99,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/candles-140",
            "value": 1,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/indicators-0",
            "value": 1.04,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/indicators-3",
            "value": 1,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/indicators-7",
            "value": 1.01,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/indicators-14",
            "value": 1.02,
            "unit": "x"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kangqiao610@gmail.com",
            "name": "Andy.Zhao",
            "username": "kangqiao"
          },
          "committer": {
            "email": "kangqiao610@gmail.com",
            "name": "Andy.Zhao",
            "username": "kangqiao"
          },
          "distinct": true,
          "id": "a088f1447cb28ca26e6e50244747535999277029",
          "message": "feat(flexi_kline): expose latest price label width to indicators\n\nAdd PaintContext.latestPriceLabelWidth and PaintObject.isLatestCandleInView so any indicator can tell whether the candle draws the latest price or the last price. The width is held by CandleBasePaintObject and replaces CandlePaintObject.latestPriceLabelOffsetX.\n\nSplit paintLatestPriceMarkers into paintInViewPriceMark, which returns the label width, and paintOffViewPriceMark, which returns the label rect. offViewPriceLabelRect is now read-only and cleared when offViewPriceMark is hidden.\n\nSize the latest price and the countdown to the wider of the two so a long countdown is not cut off.",
          "timestamp": "2026-11-23T23:54:32+08:00",
          "tree_id": "fd8d963eedd7f816331b75b44a6e29c4cd80700d",
          "url": "https://github.com/FlexiKline/FlexiKline/commit/a088f1447cb28ca26e6e50244747535999277029"
        },
        "date": 1795525401483,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "frame_scenarios/scale/base",
            "value": 0.99,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/realtime/base",
            "value": 1.59,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/startup/base",
            "value": 0.68,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/scale/multi",
            "value": 1.04,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/realtime/multi",
            "value": 1.28,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/startup/multi",
            "value": 0.8,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/candles-40",
            "value": 0.96,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/candles-140",
            "value": 1.03,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/indicators-0",
            "value": 0.98,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/indicators-3",
            "value": 0.99,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/indicators-7",
            "value": 0.96,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/indicators-14",
            "value": 1.02,
            "unit": "x"
          },
          {
            "name": "frame_variants/zoom/base",
            "value": 0.99,
            "unit": "x"
          },
          {
            "name": "frame_variants/zoom/multi",
            "value": 1.01,
            "unit": "x"
          },
          {
            "name": "frame_variants/resize/multi",
            "value": 0.98,
            "unit": "x"
          },
          {
            "name": "frame_variants/candles/hollow/cw2",
            "value": 0.93,
            "unit": "x"
          },
          {
            "name": "frame_variants/candles/ohlc/cw2",
            "value": 0.93,
            "unit": "x"
          },
          {
            "name": "frame_variants/candles/line/cw2",
            "value": 1.03,
            "unit": "x"
          },
          {
            "name": "paint_frame/pan/base/cw7",
            "value": 0.99,
            "unit": "x"
          },
          {
            "name": "paint_frame/pan/base/cw2",
            "value": 0.98,
            "unit": "x"
          },
          {
            "name": "paint_frame/cross/base/slow",
            "value": 0.98,
            "unit": "x"
          },
          {
            "name": "paint_frame/cross/base/fast",
            "value": 1.03,
            "unit": "x"
          },
          {
            "name": "paint_frame/pan/multi/cw7",
            "value": 0.99,
            "unit": "x"
          },
          {
            "name": "paint_frame/pan/multi/cw2",
            "value": 1.03,
            "unit": "x"
          },
          {
            "name": "paint_frame/cross/multi/slow",
            "value": 1.01,
            "unit": "x"
          },
          {
            "name": "paint_frame/cross/multi/fast",
            "value": 1.01,
            "unit": "x"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kangqiao610@gmail.com",
            "name": "Andy.Zhao",
            "username": "kangqiao"
          },
          "committer": {
            "email": "kangqiao610@gmail.com",
            "name": "Andy.Zhao",
            "username": "kangqiao"
          },
          "distinct": true,
          "id": "3ec9979e9af13d1f58f1ee8a33ebfc41057f7940",
          "message": "fix(flexi_kline): lay out main pane tips from padding.top and repaint after the tips area changes\n\n- Start main pane tips at padding.top and keep the same padding between the\n  tips and the chart; no tips reserve no area.\n- Order tips rows by the order indicators were added to the main pane instead\n  of zIndex (new MainPaintObject.linkedChildren), so the volume no longer\n  always takes the first row.\n- Repaint the chart once more after a frame that changed the tips area\n  height, so candles, indicator lines and the cross price label no longer\n  drift apart (new read-only MainPaintObject.tipsAreaHeight).\n- Paint the cross line and tooltip after the indicators' cross content.\n- Bump flexi_kline to 2.8.1.",
          "timestamp": "2026-11-26T22:02:00+08:00",
          "tree_id": "efc518a5910afc76684298b811c009f69640e42a",
          "url": "https://github.com/FlexiKline/FlexiKline/commit/3ec9979e9af13d1f58f1ee8a33ebfc41057f7940"
        },
        "date": 1795768795848,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "frame_variants/zoom/base",
            "value": 0.99,
            "unit": "x"
          },
          {
            "name": "frame_variants/zoom/multi",
            "value": 0.99,
            "unit": "x"
          },
          {
            "name": "frame_variants/resize/multi",
            "value": 1,
            "unit": "x"
          },
          {
            "name": "frame_variants/candles/hollow/cw2",
            "value": 0.97,
            "unit": "x"
          },
          {
            "name": "frame_variants/candles/ohlc/cw2",
            "value": 0.99,
            "unit": "x"
          },
          {
            "name": "frame_variants/candles/line/cw2",
            "value": 0.97,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/scale/base",
            "value": 0.94,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/realtime/base",
            "value": 1.01,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/startup/base",
            "value": 0.97,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/scale/multi",
            "value": 0.98,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/realtime/multi",
            "value": 0.96,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/startup/multi",
            "value": 0.95,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/candles-40",
            "value": 1.03,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/candles-140",
            "value": 1.09,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/indicators-0",
            "value": 1.16,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/indicators-3",
            "value": 1,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/indicators-7",
            "value": 0.98,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/indicators-14",
            "value": 0.98,
            "unit": "x"
          },
          {
            "name": "paint_frame/pan/base/cw7",
            "value": 1,
            "unit": "x"
          },
          {
            "name": "paint_frame/pan/base/cw2",
            "value": 1.01,
            "unit": "x"
          },
          {
            "name": "paint_frame/cross/base/slow",
            "value": 1.01,
            "unit": "x"
          },
          {
            "name": "paint_frame/cross/base/fast",
            "value": 0.97,
            "unit": "x"
          },
          {
            "name": "paint_frame/pan/multi/cw7",
            "value": 1,
            "unit": "x"
          },
          {
            "name": "paint_frame/pan/multi/cw2",
            "value": 1,
            "unit": "x"
          },
          {
            "name": "paint_frame/cross/multi/slow",
            "value": 1.01,
            "unit": "x"
          },
          {
            "name": "paint_frame/cross/multi/fast",
            "value": 0.98,
            "unit": "x"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kangqiao610@gmail.com",
            "name": "Andy.Zhao",
            "username": "kangqiao"
          },
          "committer": {
            "email": "kangqiao610@gmail.com",
            "name": "Andy.Zhao",
            "username": "kangqiao"
          },
          "distinct": true,
          "id": "b25ca1bc5dc7dd16722e6fcf2c217506624cd547",
          "message": "fix(flexi_kline): serialize IIndicatorKey with a fixed type prefix and prepare 2.8.2\n\nruntimeType.toString() is shortened in obfuscated and Web release builds, so persisted keys could not be read back and activated indicators were lost on restart. FlexiDrawType gains a readable toString.",
          "timestamp": "2026-11-27T18:09:06+08:00",
          "tree_id": "6498ae8cc87f9f54f769fc2c9d0e47959ba25aef",
          "url": "https://github.com/FlexiKline/FlexiKline/commit/b25ca1bc5dc7dd16722e6fcf2c217506624cd547"
        },
        "date": 1795774481832,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "frame_variants/zoom/base",
            "value": 1.01,
            "unit": "x"
          },
          {
            "name": "frame_variants/zoom/multi",
            "value": 1,
            "unit": "x"
          },
          {
            "name": "frame_variants/resize/multi",
            "value": 1.05,
            "unit": "x"
          },
          {
            "name": "frame_variants/candles/hollow/cw2",
            "value": 1,
            "unit": "x"
          },
          {
            "name": "frame_variants/candles/ohlc/cw2",
            "value": 0.97,
            "unit": "x"
          },
          {
            "name": "frame_variants/candles/line/cw2",
            "value": 0.95,
            "unit": "x"
          },
          {
            "name": "paint_frame/pan/base/cw7",
            "value": 1.04,
            "unit": "x"
          },
          {
            "name": "paint_frame/pan/base/cw2",
            "value": 1.04,
            "unit": "x"
          },
          {
            "name": "paint_frame/cross/base/slow",
            "value": 1.02,
            "unit": "x"
          },
          {
            "name": "paint_frame/cross/base/fast",
            "value": 1.02,
            "unit": "x"
          },
          {
            "name": "paint_frame/pan/multi/cw7",
            "value": 1,
            "unit": "x"
          },
          {
            "name": "paint_frame/pan/multi/cw2",
            "value": 0.96,
            "unit": "x"
          },
          {
            "name": "paint_frame/cross/multi/slow",
            "value": 0.97,
            "unit": "x"
          },
          {
            "name": "paint_frame/cross/multi/fast",
            "value": 0.98,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/scale/base",
            "value": 1.01,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/realtime/base",
            "value": 1.01,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/startup/base",
            "value": 1.07,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/scale/multi",
            "value": 0.97,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/realtime/multi",
            "value": 0.97,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/startup/multi",
            "value": 1.05,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/candles-40",
            "value": 0.99,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/candles-140",
            "value": 0.89,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/indicators-0",
            "value": 0.85,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/indicators-3",
            "value": 0.99,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/indicators-7",
            "value": 0.99,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/indicators-14",
            "value": 0.98,
            "unit": "x"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kangqiao610@gmail.com",
            "name": "Andy.Zhao",
            "username": "kangqiao"
          },
          "committer": {
            "email": "kangqiao610@gmail.com",
            "name": "Andy.Zhao",
            "username": "kangqiao"
          },
          "distinct": true,
          "id": "938cdc95cfb44fb072a381b82d2784f7fa7b1728",
          "message": "fix(flexi_kline): handle indicator taps before draw object selection and prepare 2.8.3\n\nIn Prepared, and in Exited with allowSelectWhenExit, a tap on an indicator\ncontrol such as the off-view latest price label is handled first, so it is\nno longer swallowed by a draw object with a large hit area.",
          "timestamp": "2026-11-30T14:46:24+08:00",
          "tree_id": "18d14b44705de81eb181635714c47b94cde9581d",
          "url": "https://github.com/FlexiKline/FlexiKline/commit/938cdc95cfb44fb072a381b82d2784f7fa7b1728"
        },
        "date": 1796023598435,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "frame_variants/zoom/base",
            "value": 0.92,
            "unit": "x"
          },
          {
            "name": "frame_variants/zoom/multi",
            "value": 0.95,
            "unit": "x"
          },
          {
            "name": "frame_variants/resize/multi",
            "value": 1.02,
            "unit": "x"
          },
          {
            "name": "frame_variants/candles/hollow/cw2",
            "value": 0.96,
            "unit": "x"
          },
          {
            "name": "frame_variants/candles/ohlc/cw2",
            "value": 0.95,
            "unit": "x"
          },
          {
            "name": "frame_variants/candles/line/cw2",
            "value": 0.96,
            "unit": "x"
          },
          {
            "name": "paint_frame/pan/base/cw7",
            "value": 0.97,
            "unit": "x"
          },
          {
            "name": "paint_frame/pan/base/cw2",
            "value": 0.93,
            "unit": "x"
          },
          {
            "name": "paint_frame/cross/base/slow",
            "value": 0.97,
            "unit": "x"
          },
          {
            "name": "paint_frame/cross/base/fast",
            "value": 0.95,
            "unit": "x"
          },
          {
            "name": "paint_frame/pan/multi/cw7",
            "value": 1,
            "unit": "x"
          },
          {
            "name": "paint_frame/pan/multi/cw2",
            "value": 0.98,
            "unit": "x"
          },
          {
            "name": "paint_frame/cross/multi/slow",
            "value": 0.99,
            "unit": "x"
          },
          {
            "name": "paint_frame/cross/multi/fast",
            "value": 0.94,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/scale/base",
            "value": 1.01,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/realtime/base",
            "value": 0.97,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/startup/base",
            "value": 0.89,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/scale/multi",
            "value": 0.95,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/realtime/multi",
            "value": 1.03,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/startup/multi",
            "value": 0.98,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/candles-40",
            "value": 0.96,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/candles-140",
            "value": 1.05,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/indicators-0",
            "value": 0.99,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/indicators-3",
            "value": 0.97,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/indicators-7",
            "value": 1.03,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/indicators-14",
            "value": 0.99,
            "unit": "x"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kangqiao610@gmail.com",
            "name": "Andy.Zhao",
            "username": "kangqiao"
          },
          "committer": {
            "email": "kangqiao610@gmail.com",
            "name": "Andy.Zhao",
            "username": "kangqiao"
          },
          "distinct": true,
          "id": "678e7684b7412ec65dc4b1dd5955d41e4ebf2fe1",
          "message": "docs(benchmark): add 2.7.2 to 2.8.4 on-device results\n\nPass --no-dds to flutter drive in trace mode so traceAction can reach the VM Service.",
          "timestamp": "2026-12-06T22:14:59+08:00",
          "tree_id": "f2711552a9cefa77f3e165538dc9984ee352f951",
          "url": "https://github.com/FlexiKline/FlexiKline/commit/678e7684b7412ec65dc4b1dd5955d41e4ebf2fe1"
        },
        "date": 1796569340796,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "frame_variants/zoom/base",
            "value": 0.96,
            "unit": "x"
          },
          {
            "name": "frame_variants/zoom/multi",
            "value": 1.02,
            "unit": "x"
          },
          {
            "name": "frame_variants/resize/multi",
            "value": 0.99,
            "unit": "x"
          },
          {
            "name": "frame_variants/candles/hollow/cw2",
            "value": 0.95,
            "unit": "x"
          },
          {
            "name": "frame_variants/candles/ohlc/cw2",
            "value": 1,
            "unit": "x"
          },
          {
            "name": "frame_variants/candles/line/cw2",
            "value": 1.01,
            "unit": "x"
          },
          {
            "name": "paint_frame/pan/base/cw7",
            "value": 1.07,
            "unit": "x"
          },
          {
            "name": "paint_frame/pan/base/cw2",
            "value": 1.02,
            "unit": "x"
          },
          {
            "name": "paint_frame/cross/base/slow",
            "value": 0.98,
            "unit": "x"
          },
          {
            "name": "paint_frame/cross/base/fast",
            "value": 0.99,
            "unit": "x"
          },
          {
            "name": "paint_frame/pan/multi/cw7",
            "value": 1.01,
            "unit": "x"
          },
          {
            "name": "paint_frame/pan/multi/cw2",
            "value": 0.97,
            "unit": "x"
          },
          {
            "name": "paint_frame/cross/multi/slow",
            "value": 1.01,
            "unit": "x"
          },
          {
            "name": "paint_frame/cross/multi/fast",
            "value": 0.99,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/scale/base",
            "value": 1.06,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/realtime/base",
            "value": 1.01,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/startup/base",
            "value": 0.94,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/scale/multi",
            "value": 0.97,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/realtime/multi",
            "value": 1,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/startup/multi",
            "value": 1.12,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/candles-40",
            "value": 0.98,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/candles-140",
            "value": 0.99,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/indicators-0",
            "value": 0.98,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/indicators-3",
            "value": 0.98,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/indicators-7",
            "value": 0.99,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/indicators-14",
            "value": 1.01,
            "unit": "x"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kangqiao610@gmail.com",
            "name": "Andy.Zhao",
            "username": "kangqiao"
          },
          "committer": {
            "email": "kangqiao610@gmail.com",
            "name": "Andy.Zhao",
            "username": "kangqiao"
          },
          "distinct": true,
          "id": "494b73b29e9bf13b1d043a7ef531ebb5dbf0651d",
          "message": "fix(flexi_kline): ignore pointer events after the gesture detector unmounts and prepare 2.8.5\n\nUnmounting does not cancel a pointer: the Listener keeps receiving its\nlater events along the cached hit-test path. The touch detector read\nState.context for the hit slop on such a late move and crashed; it now\nskips late moves, and a late lift no longer drives a disposed controller\nwhile still finishing the drag when the controller is alive.\n\nThe non-touch detector has no pointer-up handler and its recognizers die\nwith it, so it now cancels an unfinished PaintObject drag in dispose\ninstead of leaving the controller locked, and removes its keyboard focus\nlisteners and disposes the cursor notifier.\n\nDisposing a detector only clears moveToPositionCallback when it is still\nits own, so a replacement detector on the same controller keeps it.",
          "timestamp": "2026-12-11T15:49:27+08:00",
          "tree_id": "5f534aa75a38f162526e1abc60f652b5cf3e1b69",
          "url": "https://github.com/FlexiKline/FlexiKline/commit/494b73b29e9bf13b1d043a7ef531ebb5dbf0651d"
        },
        "date": 1796976167900,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "frame_variants/zoom/base",
            "value": 0.95,
            "unit": "x"
          },
          {
            "name": "frame_variants/zoom/multi",
            "value": 0.96,
            "unit": "x"
          },
          {
            "name": "frame_variants/resize/multi",
            "value": 0.96,
            "unit": "x"
          },
          {
            "name": "frame_variants/candles/hollow/cw2",
            "value": 0.98,
            "unit": "x"
          },
          {
            "name": "frame_variants/candles/ohlc/cw2",
            "value": 0.96,
            "unit": "x"
          },
          {
            "name": "frame_variants/candles/line/cw2",
            "value": 0.99,
            "unit": "x"
          },
          {
            "name": "paint_frame/pan/base/cw7",
            "value": 1.07,
            "unit": "x"
          },
          {
            "name": "paint_frame/pan/base/cw2",
            "value": 0.99,
            "unit": "x"
          },
          {
            "name": "paint_frame/cross/base/slow",
            "value": 0.97,
            "unit": "x"
          },
          {
            "name": "paint_frame/cross/base/fast",
            "value": 1.05,
            "unit": "x"
          },
          {
            "name": "paint_frame/pan/multi/cw7",
            "value": 1,
            "unit": "x"
          },
          {
            "name": "paint_frame/pan/multi/cw2",
            "value": 1.02,
            "unit": "x"
          },
          {
            "name": "paint_frame/cross/multi/slow",
            "value": 1.07,
            "unit": "x"
          },
          {
            "name": "paint_frame/cross/multi/fast",
            "value": 0.99,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/scale/base",
            "value": 1,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/realtime/base",
            "value": 1.03,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/startup/base",
            "value": 0.93,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/scale/multi",
            "value": 1,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/realtime/multi",
            "value": 1,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/startup/multi",
            "value": 1.28,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/candles-40",
            "value": 1.06,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/candles-140",
            "value": 1.02,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/indicators-0",
            "value": 0.98,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/indicators-3",
            "value": 0.99,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/indicators-7",
            "value": 0.95,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/indicators-14",
            "value": 1,
            "unit": "x"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kangqiao610@gmail.com",
            "name": "Andy.Zhao",
            "username": "kangqiao"
          },
          "committer": {
            "email": "kangqiao610@gmail.com",
            "name": "Andy.Zhao",
            "username": "kangqiao"
          },
          "distinct": true,
          "id": "c53638a25b87271bf41004a1008dbe1295dcc5e4",
          "message": "docs(readme): add pub badges for all four packages\n\nDispose the controller before the test body ends in candle_indicator_test so the countdown timer is not pending on Flutter 3.41.0, and merge redundant candle tests.",
          "timestamp": "2026-12-15T23:18:12+08:00",
          "tree_id": "7f56ea358c8b26c7ff2403f941743a7665d5c21d",
          "url": "https://github.com/FlexiKline/FlexiKline/commit/c53638a25b87271bf41004a1008dbe1295dcc5e4"
        },
        "date": 1797348579396,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "frame_variants/zoom/base",
            "value": 1.7,
            "unit": "x"
          },
          {
            "name": "frame_variants/zoom/multi",
            "value": 1.19,
            "unit": "x"
          },
          {
            "name": "frame_variants/resize/multi",
            "value": 1.27,
            "unit": "x"
          },
          {
            "name": "frame_variants/candles/hollow/cw2",
            "value": 1.31,
            "unit": "x"
          },
          {
            "name": "frame_variants/candles/ohlc/cw2",
            "value": 1.49,
            "unit": "x"
          },
          {
            "name": "frame_variants/candles/line/cw2",
            "value": 2.21,
            "unit": "x"
          },
          {
            "name": "paint_frame/pan/base/cw7",
            "value": 1.22,
            "unit": "x"
          },
          {
            "name": "paint_frame/pan/base/cw2",
            "value": 1.5,
            "unit": "x"
          },
          {
            "name": "paint_frame/cross/base/slow",
            "value": 1.61,
            "unit": "x"
          },
          {
            "name": "paint_frame/cross/base/fast",
            "value": 1.25,
            "unit": "x"
          },
          {
            "name": "paint_frame/pan/multi/cw7",
            "value": 1.03,
            "unit": "x"
          },
          {
            "name": "paint_frame/pan/multi/cw2",
            "value": 1.18,
            "unit": "x"
          },
          {
            "name": "paint_frame/cross/multi/slow",
            "value": 1.5,
            "unit": "x"
          },
          {
            "name": "paint_frame/cross/multi/fast",
            "value": 1.31,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/scale/base",
            "value": 1.34,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/realtime/base",
            "value": 1.48,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/startup/base",
            "value": 0.91,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/scale/multi",
            "value": 1.19,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/realtime/multi",
            "value": 1.16,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/startup/multi",
            "value": 0.92,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/candles-40",
            "value": 3.97,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/candles-140",
            "value": 2.82,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/indicators-0",
            "value": 2.42,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/indicators-3",
            "value": 1.37,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/indicators-7",
            "value": 1.27,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/indicators-14",
            "value": 1.11,
            "unit": "x"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kangqiao610@gmail.com",
            "name": "Andy.Zhao",
            "username": "kangqiao"
          },
          "committer": {
            "email": "kangqiao610@gmail.com",
            "name": "Andy.Zhao",
            "username": "kangqiao"
          },
          "distinct": true,
          "id": "80cf30af1960da7293f0dff50aa81e1d490a4a1c",
          "message": "chore(release): prepare flexi_kline 2.9.2 and flexi_painting 0.3.1",
          "timestamp": "2026-12-25T16:33:46+08:00",
          "tree_id": "86e3ac9ac2d0e38b2a6cdf03283a341ca02657f0",
          "url": "https://github.com/FlexiKline/FlexiKline/commit/80cf30af1960da7293f0dff50aa81e1d490a4a1c"
        },
        "date": 1798291738140,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "frame_variants/zoom/base",
            "value": 0.93,
            "unit": "x"
          },
          {
            "name": "frame_variants/zoom/multi",
            "value": 0.98,
            "unit": "x"
          },
          {
            "name": "frame_variants/resize/multi",
            "value": 0.99,
            "unit": "x"
          },
          {
            "name": "frame_variants/candles/hollow/cw2",
            "value": 0.99,
            "unit": "x"
          },
          {
            "name": "frame_variants/candles/ohlc/cw2",
            "value": 1.04,
            "unit": "x"
          },
          {
            "name": "frame_variants/candles/line/cw2",
            "value": 0.95,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/scale/base",
            "value": 0.95,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/realtime/base",
            "value": 0.97,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/startup/base",
            "value": 1.02,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/scale/multi",
            "value": 0.99,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/realtime/multi",
            "value": 0.96,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/startup/multi",
            "value": 1.06,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/candles-40",
            "value": 0.97,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/candles-140",
            "value": 1,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/candles-400",
            "value": 0.96,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/indicators-0",
            "value": 1.01,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/indicators-3",
            "value": 1.01,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/indicators-7",
            "value": 1.02,
            "unit": "x"
          },
          {
            "name": "frame_scenarios/load/indicators-14",
            "value": 0.99,
            "unit": "x"
          },
          {
            "name": "paint_frame/pan/base/cw7",
            "value": 0.99,
            "unit": "x"
          },
          {
            "name": "paint_frame/pan/base/cw2",
            "value": 1.04,
            "unit": "x"
          },
          {
            "name": "paint_frame/cross/base/slow",
            "value": 1.09,
            "unit": "x"
          },
          {
            "name": "paint_frame/cross/base/fast",
            "value": 1.02,
            "unit": "x"
          },
          {
            "name": "paint_frame/pan/multi/cw7",
            "value": 0.97,
            "unit": "x"
          },
          {
            "name": "paint_frame/pan/multi/cw2",
            "value": 0.99,
            "unit": "x"
          },
          {
            "name": "paint_frame/cross/multi/slow",
            "value": 0.99,
            "unit": "x"
          },
          {
            "name": "paint_frame/cross/multi/fast",
            "value": 0.98,
            "unit": "x"
          }
        ]
      }
    ]
  }
}