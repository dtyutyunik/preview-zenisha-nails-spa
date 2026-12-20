const $ = s => document.querySelector(s)
const all = s => [...document.querySelectorAll(s)]
let ru = false
const motion = matchMedia('(prefers-reduced-motion: no-preference)')
const menu = $('#menu')
function toggleMenu(open) {
  menu.setAttribute('aria-expanded',open)
  $('nav').classList.toggle('show',open)
}
menu.onclick = () => toggleMenu(!$('nav').classList.contains('show'))
$('nav').onclick = () => toggleMenu(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)})

function hours(){
  const ny = new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',hourCycle:'h23',hour:'numeric',weekday:'short'}).formatToParts(new Date())
  const part = name => ny.find(p=>p.type===name).value
  const open = +part('hour')>=10 && +part('hour')<20
  $('#status').textContent = open ? (ru?'Открыто':'Open now') : (ru?'Закрыто':'Closed now')
  $('#status').classList.toggle('open',open)
  all('tr').forEach((row,i)=>row.classList.toggle('today','Sun Mon Tue Wed Thu Fri Sat'.split(' ')[i]===part('weekday')))
}
hours()
setInterval(hours,30000)

const dialog = $('dialog')
all('.grid button').forEach(b=>b.onclick=()=>{
  $('dialog div').replaceChildren(b.firstElementChild.cloneNode(true))
  dialog.showModal()
})
$('dialog button').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
let slide=0
const heroSlides=[
 ['assets/jeweled-stiletto-nails.jpg','Chrome stiletto nails with silver 3D details','Хромированные стилеты с серебряным декором'],
 ['assets/ornate-navy-gold-nails.jpg','Navy, gold foil and white nail art','Роспись: синий, золото и белый'],
 ['assets/hand-white-nails-recolor.jpg','Long square white nails with glitter accents','Длинный белый квадрат с блестящими акцентами']
]
all('.controls button').forEach((b,i)=>b.onclick=()=>{
  slide=(slide+(i?1:2))%3
  const img=$('.slides img')
  img.src=heroSlides[slide][0]
  img.dataset.en=heroSlides[slide][1]
  img.dataset.alt=heroSlides[slide][2]
  img.alt=heroSlides[slide][ru?2:1]
  $('output').textContent='0'+(slide+1)+' / 03'
})

// Nail outlines traced on hand-white-nails-recolor.jpg (1280 x 1600 px space).
// base = the ellipse that keeps the nail bed sheer in French mode; null = thumb seen from the side.
const NAILS=[{"d":"M182.5 477C187.1 476.8 195.8 476.9 200 478C204.2 479.1 206.2 481.4 207.5 483.75C208.8 486.1 208.8 489.3 208 492C207.2 494.7 204.8 497.0 203 500C201.2 503.0 198.8 505.8 197 510C195.2 514.2 193.2 519.2 192 525C190.8 530.8 191.0 539.5 190 545C189.0 550.5 188.5 553.4 186 558C183.5 562.6 178.9 568.4 175 572.5C171.1 576.6 166.7 580.6 162.5 582.5C158.3 584.4 153.8 584.8 150 584C146.2 583.2 142.7 581.5 140 577.5C137.3 573.5 135.2 566.2 134 560C132.8 553.8 131.9 546.7 132.5 540C133.1 533.3 135.0 526.2 137.5 520C140.0 513.8 143.3 508.2 147.5 502.5C151.7 496.8 158.3 489.8 162.5 486C166.7 482.2 169.2 481.0 172.5 479.5C175.8 478.0 177.9 477.2 182.5 477Z","base":null},{"d":"M376 445C375.1 441.3 374.7 432.5 374.5 425C374.3 417.5 374.2 406.7 375 400C375.8 393.3 376.9 388.8 379 385C381.1 381.2 384.0 379.2 387.5 377.5C391.0 375.8 395.4 375.1 400 375C404.6 374.9 406.7 375.3 415 377C423.3 378.7 437.9 381.8 450 385C462.1 388.2 475.8 392.5 487.5 396C499.2 399.5 510.8 402.9 520 406C529.2 409.1 540.5 412.5 542.5 414.5C544.5 416.5 539.1 418.2 532 418C524.9 417.8 510.3 415.0 500 413C489.7 411.0 480.0 408.2 470 406C460.0 403.8 449.6 401.1 440 399.5C430.4 397.9 419.5 396.8 412.5 396.5C405.5 396.2 401.8 396.6 398 397.5C394.2 398.4 391.8 399.4 390 402C388.2 404.6 387.7 408.3 387 413C386.3 417.7 386.2 424.7 386 430C385.8 435.3 386.5 442.2 385.5 445C384.5 447.8 381.6 447.0 380 447C378.4 447.0 376.9 448.7 376 445Z","base":null},{"d":"M456.8 760.7C456.8 755.8 457.7 751.9 458.5 748.7C459.3 745.5 460.2 744.0 461.5 741.4C462.8 738.8 464.3 735.5 466.5 732.9C468.7 730.3 466.3 729.1 474.5 725.7C482.7 722.3 505.0 715.4 515.5 712.6C526.0 709.8 532.7 710.1 537.5 708.9C542.3 707.6 541.7 705.6 544.5 705.1C547.3 704.6 544.3 706.9 554.5 705.9C564.7 704.9 592.8 700.1 605.5 699.0C618.2 697.9 625.3 698.9 630.5 699.4C635.7 699.9 634.3 700.2 636.5 701.7C638.7 703.2 641.7 705.2 643.5 708.3C645.3 711.3 646.6 711.2 647.5 720.0C648.4 728.8 648.9 752.0 648.9 761.1C648.9 770.2 648.4 771.2 647.5 774.4C646.6 777.6 647.5 777.9 643.5 780.4C639.5 782.9 630.8 786.5 623.5 789.4C616.2 792.3 612.8 793.9 599.5 797.6C586.2 801.3 556.2 809.1 543.5 811.7C530.8 814.3 532.3 813.5 523.5 813.0C514.7 812.5 497.0 810.0 490.5 809.0C484.0 808.0 488.2 808.9 484.5 806.7C480.8 804.5 471.8 798.4 468.5 795.7C465.2 793.0 466.2 793.6 464.5 790.7C462.8 787.8 459.8 783.1 458.5 778.1C457.2 773.1 456.8 765.6 456.8 760.7Z","base":{"cx":482.1,"cy":765.9,"rx":121.9,"ry":58.5,"rot":-11.2}},{"d":"M512.8 943.1C512.8 937.4 512.7 934.5 514.5 930.7C516.3 926.9 520.3 923.0 523.5 920.1C526.7 917.2 525.3 916.7 533.5 913.3C541.7 909.9 558.7 903.5 572.5 899.6C586.3 895.7 604.5 892.1 616.5 889.7C628.5 887.3 638.8 885.8 644.5 885.0C650.2 884.2 648.3 884.5 650.5 885.1C652.7 885.7 655.5 888.0 657.5 888.6C659.5 889.2 659.7 889.9 662.5 889.0C665.3 888.1 670.3 883.2 674.5 883.0C678.7 882.8 683.2 887.2 687.5 888.0C691.8 888.8 696.8 886.6 700.5 887.9C704.2 889.2 707.7 893.5 709.5 896.0C711.3 898.5 710.9 898.5 711.5 902.6C712.1 906.8 713.2 914.3 713.2 920.9C713.2 927.5 713.0 936.8 711.5 942.0C710.0 947.2 706.8 949.3 704.5 952.0C702.2 954.7 705.3 955.3 697.5 958.1C689.7 960.9 667.8 965.4 657.5 968.7C647.2 972.0 647.3 974.5 635.5 977.7C623.7 980.9 595.8 985.7 586.5 987.9C577.2 990.1 582.2 991.0 579.5 991.0C576.8 991.0 575.3 988.3 570.5 988.0C565.7 987.7 556.7 989.9 550.5 989.4C544.3 988.9 538.5 987.0 533.5 985.0C528.5 983.0 523.3 979.5 520.5 977.3C517.7 975.1 517.5 973.9 516.5 971.9C515.5 969.9 515.1 969.9 514.5 965.1C513.9 960.3 512.8 948.8 512.8 943.1Z","base":{"cx":540.2,"cy":957.7,"rx":128.3,"ry":52.4,"rot":-17.6}},{"d":"M565.8 1099.1C566.1 1095.5 565.9 1092.9 568.5 1089.6C571.1 1086.3 573.8 1083.5 581.5 1079.4C589.2 1075.4 598.7 1070.7 614.5 1065.3C630.3 1059.9 660.7 1051.1 676.5 1047.1C692.3 1043.0 702.3 1042.0 709.5 1041.0C716.7 1040.0 716.8 1040.6 719.5 1041.3C722.2 1042.0 723.2 1041.5 725.5 1044.9C727.8 1048.3 731.9 1055.1 733.5 1061.7C735.1 1068.3 734.9 1079.6 734.9 1084.4C734.9 1089.2 734.2 1089.2 733.5 1090.6C732.8 1092.0 735.5 1090.2 730.5 1092.9C725.5 1095.6 721.5 1099.4 703.5 1106.9C685.5 1114.4 640.3 1133.0 622.5 1137.7C604.7 1142.4 603.8 1136.8 596.5 1135.3C589.2 1133.8 583.0 1131.6 578.5 1129.0C574.0 1126.4 571.5 1122.7 569.5 1119.7C567.5 1116.7 567.2 1114.3 566.6 1110.9C566.0 1107.5 565.5 1102.6 565.8 1099.1Z","base":{"cx":588.7,"cy":1106.0,"rx":107.9,"ry":40.2,"rot":-16.3}},{"d":"M771.8 1039.4C771.8 1036.9 772.7 1034.2 773.5 1032.4C774.3 1030.6 771.0 1032.5 776.5 1028.7C782.0 1024.9 793.2 1017.4 806.5 1009.7C819.8 1002.0 843.8 988.2 856.5 982.4C869.2 976.5 875.0 976.5 882.5 974.6C890.0 972.7 897.5 971.4 901.5 971.0C905.5 970.6 903.5 970.4 906.5 972.4C909.5 974.4 916.0 978.3 919.5 982.7C923.0 987.1 925.9 994.2 927.5 999.0C929.1 1003.8 929.2 1006.1 929.2 1011.6C929.2 1017.1 929.0 1025.1 927.5 1031.9C926.0 1038.7 922.5 1048.1 920.5 1052.4C918.5 1056.7 921.8 1053.9 915.5 1057.7C909.2 1061.5 900.3 1067.5 882.5 1075.3C864.7 1083.1 823.3 1099.5 808.5 1104.4C793.7 1109.4 796.8 1105.2 793.5 1105.0C790.2 1104.8 790.5 1111.7 788.5 1103.4C786.5 1095.1 784.0 1064.6 781.5 1055.3C779.0 1046.0 775.1 1050.1 773.5 1047.4C771.9 1044.8 771.8 1041.9 771.8 1039.4Z","base":{"cx":906.4,"cy":1006.2,"rx":105.6,"ry":53.3,"rot":-25.3}},{"d":"M832.8 609.9C832.8 602.9 832.9 596.6 834.5 591.4C836.1 586.2 839.8 581.6 842.5 578.7C845.2 575.8 845.8 575.7 850.5 574.1C855.2 572.5 865.7 570.6 870.5 569.0C875.3 567.4 873.2 566.7 879.5 564.7C885.8 562.7 893.7 559.8 908.5 557.0C923.3 554.2 953.2 549.5 968.5 548.0C983.8 546.5 993.3 546.8 1000.5 548.1C1007.7 549.5 1009.0 551.9 1011.5 556.1C1014.0 560.4 1014.6 567.9 1015.4 573.6C1016.2 579.3 1016.4 586.1 1016.2 590.4C1016.1 594.7 1015.5 596.5 1014.5 599.3C1013.5 602.0 1011.8 604.8 1010.5 606.9C1009.2 609.0 1008.3 610.5 1006.5 611.9C1004.7 613.3 1002.2 613.2 999.5 615.1C996.8 617.0 997.8 619.6 990.5 623.1C983.2 626.6 965.2 634.1 955.5 636.4C945.8 638.7 937.5 636.6 932.5 637.0C927.5 637.4 933.2 638.7 925.5 639.0C917.8 639.3 894.2 638.7 886.5 639.0C878.8 639.3 886.5 640.7 879.5 641.0C872.5 641.3 851.3 641.4 844.5 641.0C837.7 640.6 840.2 640.0 838.5 638.7C836.8 637.4 835.5 638.1 834.5 633.3C833.5 628.5 832.8 616.9 832.8 609.9Z","base":{"cx":993.3,"cy":592.0,"rx":116.0,"ry":48.1,"rot":-7.5}},{"d":"M840.8 1200.7C840.8 1193.1 841.9 1185.7 842.5 1181.9C843.1 1178.1 842.5 1180.0 844.5 1177.9C846.5 1175.9 848.5 1172.4 854.5 1169.6C860.5 1166.8 874.7 1162.4 880.5 1161.0C886.3 1159.6 881.0 1162.3 889.5 1161.0C898.0 1159.7 920.0 1154.5 931.5 1153.0C943.0 1151.5 952.7 1152.5 958.5 1152.0C964.3 1151.5 962.5 1150.3 966.5 1150.0C970.5 1149.7 975.2 1149.2 982.5 1150.0C989.8 1150.8 1002.8 1151.9 1010.5 1154.9C1018.2 1157.9 1024.8 1164.6 1028.5 1168.1C1032.2 1171.6 1031.5 1173.0 1032.5 1176.0C1033.5 1179.0 1034.0 1181.7 1034.2 1186.1C1034.4 1190.5 1034.2 1196.9 1033.4 1202.4C1032.6 1208.0 1031.3 1215.3 1029.5 1219.4C1027.7 1223.5 1025.2 1225.3 1022.5 1227.0C1019.8 1228.7 1016.2 1228.3 1013.5 1229.6C1010.8 1230.9 1010.7 1233.1 1006.5 1234.6C1002.3 1236.1 998.3 1237.2 988.5 1238.6C978.7 1240.0 955.7 1242.4 947.5 1243.0C939.3 1243.6 946.2 1241.7 939.5 1242.0C932.8 1242.3 914.8 1245.2 907.5 1245.0C900.2 1244.8 898.8 1240.6 895.5 1240.9C892.2 1241.2 891.0 1245.2 887.5 1246.6C884.0 1247.9 879.7 1249.0 874.5 1249.0C869.3 1249.0 860.8 1248.1 856.5 1246.4C852.2 1244.8 850.8 1242.3 848.5 1239.1C846.2 1235.9 843.8 1233.7 842.5 1227.3C841.2 1220.9 840.8 1208.3 840.8 1200.7Z","base":{"cx":1009.7,"cy":1195.3,"rx":120.8,"ry":51.0,"rot":-5.7}},{"d":"M1096.8 1321.6C1097.3 1316.8 1098.2 1310.9 1100.5 1307.0C1102.8 1303.1 1105.8 1300.4 1110.5 1298.1C1115.2 1295.8 1118.5 1295.1 1128.5 1293.3C1138.5 1291.5 1154.7 1288.5 1170.5 1287.0C1186.3 1285.5 1212.8 1284.2 1223.5 1284.0C1234.2 1283.8 1228.3 1285.7 1234.5 1286.0C1240.7 1286.3 1255.3 1285.7 1260.5 1286.0C1265.7 1286.3 1263.2 1286.2 1265.5 1288.1C1267.8 1289.9 1272.5 1294.7 1274.5 1297.1C1276.5 1299.5 1276.5 1297.7 1277.5 1302.4C1278.5 1307.1 1280.0 1319.3 1280.2 1325.1C1280.4 1330.9 1280.1 1333.4 1278.5 1337.0C1276.9 1340.6 1273.2 1344.5 1270.5 1346.6C1267.8 1348.7 1265.8 1349.3 1262.5 1349.7C1259.2 1350.1 1254.5 1348.8 1250.5 1349.0C1246.5 1349.2 1242.8 1349.5 1238.5 1351.1C1234.2 1352.7 1235.5 1356.8 1224.5 1358.4C1213.5 1360.1 1189.8 1360.6 1172.5 1361.0C1155.2 1361.4 1131.2 1361.6 1120.5 1361.0C1109.8 1360.4 1111.7 1359.3 1108.5 1357.3C1105.3 1355.3 1103.3 1352.4 1101.5 1348.9C1099.7 1345.4 1098.4 1340.6 1097.6 1336.1C1096.8 1331.5 1096.3 1326.4 1096.8 1321.6Z","base":{"cx":1256.0,"cy":1319.4,"rx":113.4,"ry":41.8,"rot":-3.7}}]
const VB=[40,290,1240,1130]
const FRENCH_BASE='#f6d6d6'
const shades=[
 ['Ruby','Рубин','#a3193f'],['Cherry wine','Вишнёвое вино','#5c0d24'],['Ballet pink','Балетный розовый','#f4b3c2'],['Nude','Нюд','#dba28c'],
 ['Milky white','Молочный','#fff8f4'],['Espresso','Эспрессо','#4d2a21'],['Olive','Оливковый','#7a7440'],['Midnight plum','Ночная слива','#3d1f4a']
]
let shade=0,finish=0
const polish=$('#polish'),NS='http://www.w3.org/2000/svg'
const mk=(name,attrs,parent)=>{const n=document.createElementNS(NS,name);for(const k in attrs)n.setAttribute(k,attrs[k]);parent&&parent.append(n);return n}
const gPolish=polish.querySelector('.layer-polish'),gTips=polish.querySelector('.layer-tips'),gVelvet=polish.querySelector('.layer-velvet')
const polishPaths=[],tipPaths=[],velvetPaths=[]
NAILS.forEach((n,i)=>{
  mk('path',{d:n.d},$('#nails-clip'))
  polishPaths.push(mk('path',{d:n.d},gPolish))
  velvetPaths.push(mk('path',{d:n.d},gVelvet))
  if(n.base){
    const b=n.base,m=mk('mask',{id:'tip-'+i,maskUnits:'userSpaceOnUse',x:0,y:0,width:1280,height:1600},polish.querySelector('defs'))
    mk('rect',{width:1280,height:1600,fill:'#fff'},m)
    mk('ellipse',{cx:b.cx,cy:b.cy,rx:b.rx,ry:b.ry,transform:`rotate(${b.rot} ${b.cx} ${b.cy})`,fill:'#000'},m)
    tipPaths.push(mk('path',{d:n.d,mask:`url(#tip-${i})`},gTips))
  }
})
const finishes=['gloss','matte','french']
function render(){
  const color=shades[shade][2],french=finish===2
  polishPaths.forEach((p,i)=>p.setAttribute('fill',french&&NAILS[i].base?FRENCH_BASE:color))
  tipPaths.forEach(p=>p.setAttribute('fill',color))
  velvetPaths.forEach(p=>p.setAttribute('fill',color))
  polish.dataset.finish=finishes[finish]
  $('#shade').textContent=shades[shade][+ru]
  $('#colors').setAttribute('aria-label',ru?'Оттенок':'Shade')
  all('#colors button').forEach((b,i)=>{
    b.setAttribute('aria-pressed',shade===i)
    b.setAttribute('aria-label',shades[i][+ru])
    b.title=shades[i][+ru]
  })
  all('#finish button').forEach((b,i)=>b.setAttribute('aria-pressed',finish===i))
}
shades.forEach((s,i)=>{
  const b=document.createElement('button')
  b.style.setProperty('--color',s[2])
  b.onclick=()=>{shade=i;render()}
  $('#colors').append(b)
})
all('#finish button').forEach((b,i)=>b.onclick=()=>{finish=i;render()})
render()

// Save look: redraws the same layers on a canvas (photo, multiply color, French tips, matte veil, real highlights).
$('#save').onclick=async()=>{
  try{
    const img=new Image()
    img.src=$('#painter-photo').getAttribute('href')
    await img.decode()
    const [vx,vy,vw,vh]=VB
    const canvas=document.createElement('canvas')
    canvas.width=vw;canvas.height=vh
    const ctx=canvas.getContext('2d')
    ctx.drawImage(img,vx,vy,vw,vh,0,0,vw,vh)
    const src=ctx.getImageData(0,0,vw,vh)
    ctx.translate(-vx,-vy)
    const color=shades[shade][2]
    const all9=new Path2D(NAILS.map(n=>n.d).join(' '))
    ctx.globalCompositeOperation='multiply'
    NAILS.forEach(n=>{
      const p=new Path2D(n.d)
      ctx.fillStyle=finish===2&&n.base?FRENCH_BASE:color
      ctx.fill(p)
      if(finish===2&&n.base){
        const b=n.base
        ctx.save();ctx.clip(p);ctx.beginPath();ctx.rect(0,0,1280,1600)
        ctx.ellipse(b.cx,b.cy,b.rx,b.ry,b.rot*Math.PI/180,0,Math.PI*2)
        ctx.fillStyle=color;ctx.fill('evenodd');ctx.restore()
      }
    })
    ctx.globalCompositeOperation='source-over'
    if(finish===1){ctx.globalAlpha=.34;ctx.fillStyle=color;ctx.fill(all9);ctx.globalAlpha=1}
    else{
      const hl=document.createElement('canvas');hl.width=vw;hl.height=vh
      const hctx=hl.getContext('2d'),out=hctx.createImageData(vw,vh)
      for(let k=0;k<src.data.length;k+=4){
        const a=3*(src.data[k]+src.data[k+1]+src.data[k+2])/255-7.95
        out.data[k]=out.data[k+1]=out.data[k+2]=255
        out.data[k+3]=Math.max(0,Math.min(1,a))*255
      }
      hctx.putImageData(out,0,0)
      ctx.save();ctx.clip(all9);ctx.globalCompositeOperation='screen';ctx.drawImage(hl,vx,vy);ctx.restore()
    }
    ctx.setTransform(1,0,0,1,0,0)
    ctx.fillStyle='#27161cc2';ctx.fillRect(0,vh-48,vw,48)
    ctx.fillStyle='white';ctx.font='22px Georgia'
    ctx.fillText('Zenisha Nails Spa · '+$('#shade').textContent+' · '+$('#finish [aria-pressed=true]').textContent+' · Placeholder photo',24,vh-17)
    const link=document.createElement('a')
    link.download='Zenisha-look.jpg'
    link.href=canvas.toDataURL('image/jpeg',.92)
    link.click()
  }catch{alert(ru?'Сделайте снимок экрана или откройте сайт через HTTPS.':'Take a screenshot or open the hosted site to save this look.')}
}

all('.lang button').forEach((b,i)=>b.onclick=()=>{
  ru=!!i
  document.documentElement.lang=ru?'ru':'en'
  all('.lang button').forEach(btn=>btn.setAttribute('aria-pressed',btn===b))
  all('[data-ru],img[data-alt]').forEach(el=>{
    const prop=el.tagName==='IMG'?'alt':'textContent'
    el.dataset.en??=el[prop]
    el[prop]=ru?(el.dataset.ru||el.dataset.alt):el.dataset.en
  })
  const labels=ru?['Назад','Вперёд','Закрыть','Меню']:['Previous','Next','Close','Menu']
  all('.controls button').forEach((btn,j)=>btn.setAttribute('aria-label',labels[j]))
  $('dialog button').setAttribute('aria-label',labels[2])
  menu.setAttribute('aria-label',labels[3])
  render()
  hours()
})

// Optional desktop motion. Native scrolling and all content work independently.
function script(path){
  return new Promise((resolve,reject)=>{
    const s=document.createElement('script')
    s.src='https://cdn.jsdelivr.net/npm/'+path
    s.onload=resolve
    s.onerror=reject
    document.head.append(s)
  })
}
if(motion.matches && innerWidth>900){
  window.addEventListener('load',async()=>{
    try{
      await Promise.all([script('lenis@1.3.11/dist/lenis.min.js'),script('gsap@3.13.0/dist/gsap.min.js')])
      await script('gsap@3.13.0/dist/ScrollTrigger.min.js')
      if(!motion.matches)return
      gsap.registerPlugin(ScrollTrigger)
      const lenis=new Lenis({autoRaf:true,anchors:true})
      lenis.on('scroll',ScrollTrigger.update)
      gsap.from('.grid button',{y:16,stagger:.06,duration:.65,scrollTrigger:{trigger:'.grid',start:'top 95%'}})
      motion.addEventListener('change',()=>lenis.destroy(),{once:true})
    }catch{}
  })
}
