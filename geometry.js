/* Original botanical and still life illustrations. Drawn in local units in a 535 x 475 frame. */
const Seasons=(()=>{
  const tau=Math.PI*2,{sin,cos,abs,PI}=Math;
  const rgb=h=>h.match(/[a-f0-9]{2}/gi).map(a=>parseInt(a,16));
  const blend=(a,b,t)=>'rgb('+rgb(a).map((v,i)=>Math.round(v*(1-t)+rgb(b)[i]*t)).join(',')+')';
  const many=(n,fn)=>{for(let i=0;i<n;i++)fn(i,i/n)};
  const palettes={
    ordinary:['#f4f5f7','#141620','#3f5d4a','#52685c','#ebeeef','#151d1b','#879e96','#354d45','#c0ccc5','#c6ded3'],
    birthday:['#fcf8f3','#291e1a','#a2341c','#c24524','#f9ebe1','#371f19','#e95124','#be2e14','#ffc06d','#ff956e'],
    first:['#f0f6f1','#163529','#28604a','#397259','#e1eee6','#0d332a','#6cb697','#1d684e','#dfab44','#b4ddc6'],
    eve:['#1c3042','#fff8e5','#f7cc85','#ffd092','#223d4d','#102230','#6eae9e','#2f7771','#f9c373','#ffda9a'],
    christmas:['#062f26','#fff8e9','#ffd68a','#f0b95b','#0e4034','#051e19','#32996f','#10704f','#ffc358','#ffd581'],
    boxing:['#fcf3e4','#4b1915','#a02519','#b62d1d','#f5e3d1','#481813','#db3622','#9b150e','#e9b66d','#ffb08a'],
    last:['#f8f5f0','#392e28','#83442a','#9f5636','#f0e9de','#30221b','#ca7552','#905538','#e2b683','#eeb58b'],
    newyear:['#10141b','#f9f6ef','#ebcf8c','#f2c16d','#1c2029','#070a0f','#e0b66d','#bea36a','#ffde90','#f8cc7b'],
    lunar:['#770f16','#fff1d7','#ffda86','#f4b854','#8a1a1f','#51070d','#f1412d','#b41614','#ffca61','#ffd27a'],
    easter:['#f4f7ec','#243c31','#49643b','#9b4152','#e7eedc','#20392c','#efa8b7','#a5425c','#edb747','#fcabc0']
  };
  function values(id){
    const [bg,ink,accent,foil,wash,dark,a,b,gold,hot]=palettes[id];
    return {bg,ink,accent,foil,wash,dark,a,b,gold,hot};
  }
  function brush(c){
    const line=(pts,color,w=1,fill=false)=>{
      c.beginPath();c.moveTo(...pts[0]);for(let i=1;i<pts.length;i++) c.lineTo(...pts[i]);
      if(fill){c.closePath();c.fillStyle=color;c.fill()}else{c.lineWidth=w;c.strokeStyle=color;c.stroke()}
    };
    const poly=(p,s)=>line(p,s,0,true);
    const circ=(x,y,r,s)=>{
      c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=s;c.fill()
    };
    const rings=(x,y,r,s,w=1)=>{
      c.beginPath();c.arc(x,y,r,0,tau);c.lineWidth=w;c.strokeStyle=s;c.stroke()
    };
    const at=(x,y,a,k,fn)=>{
      c.save();c.translate(x,y);c.rotate(a);c.scale(k,k);fn();c.restore()
    };
    return {line,poly,circ,rings,at}
  }
  function cloud(c,x,y,k,colour){
    const {at}=brush(c);
    at(x,y,0,k,()=>{
      c.strokeStyle=colour;c.lineCap='round';c.lineWidth=2;
      const curl=new Path2D('M-83 7H-20C-60 7 -48 -32 -22 -24C-13 -60 35 -47 30 -19C62 -25 60 10 37 10H-51 M-70 18H23C49 18 67 16 81 9 M34 0C55 -3 36 -21 24 -7C12 5 -5 0 -4 -12C-3 -25 16 -23 10 -13 M-14 -2C-51 1 -29 -30 -14 -7C-19 -39 17 -45 19 -24');
      c.stroke(curl)
    })
  }
  // Draw the upright 福 in strokes so the paper charm needs no installed CJK font.
  function fortune(c,x,y,k=1){
    const {at,line,poly}=brush(c),g='#ffe4a0';
    at(x,y,0,k,()=>{
      c.lineCap='square';c.lineJoin='miter';
      poly([[-28,-30],[-21,-31],[-15,-23],[-21,-21]],g);
      line([[-34,-15],[-16,-15],[-23,-4],[-36,7]],g,5.1);
      line([[-24,-2],[-24,29]],g,6);line([[-22,0],[-15,7]],g,4.3);
      line([[-10,-28],[31,-28]],g,5);
      line([[-5,-7],[-5,-18],[26,-18],[26,-7],[-5,-7]],g,4.7);
      line([[-8,29],[-8,1],[29,1],[29,29]],g,5);
      line([[-7,26],[28,26]],g,4.7);line([[11,2],[11,26]],g,4.7);line([[-6,13],[28,13]],g,4.3)
    })
  }
  function packet(c,x,y,rot,k){
    const {at,poly,line,circ,rings}=brush(c);
    at(x,y,rot,k,()=>{
      const stock=rot>0?'#dc3222':'#b5231b';
      poly([[-52,-74],[52,-74],[52,74],[-52,74]],stock);
      poly([[-52,-74],[52,-74],[52,-59],[0,-29],[-52,-59]],'#f0532f');
      poly([[-52,-59],[0,-29],[52,-59],[0,-25]],'#8b1519');
      poly([[-52,74],[-9,46],[52,28],[52,74]],'#9b181948');
      for(let i of [0,4])line([[-48+i,-70+i],[48-i,-70+i],[48-i,70-i],[-48+i,70-i],[-48+i,-70+i]],'#f7be60',1.25);
      line([[-48,-58],[0,-33],[48,-58]],'#ffd273',1.8);
      circ(0,6,36,'#970c14');rings(0,6,36,'#ffd374',2.2);fortune(c,0,6,.71);
      many(5,(i,t)=>circ((t-.4)*69,55,1.9,'#ffce62'))
    })
  }

  // The illustrations share a small set of printing tools. The pattern is
  // clipped to ink only, so paper, text and the product screens stay crisp.
  let grain;
  function paper(c,w,h){
    if(!grain){
      grain=document.createElement('canvas');
      grain.width=grain.height=173;
      const ctx=grain.getContext('2d'), data=ctx.createImageData(173,173);
      let s=1864;
      for(let i=0;i<data.data.length;i+=4){
        const u=(s=s*16807%2147483647)/2147483647;
        const v=u>.5;
        data.data[i]=v?255:42;data.data[i+1]=v?239:21;data.data[i+2]=v?190:16;
        data.data[i+3]=Math.abs(u-.5)**2*165;
      }
      ctx.putImageData(data,0,0)
    }
    c.save();c.globalCompositeOperation='source-atop';
    c.fillStyle=c.createPattern(grain,'repeat');c.fillRect(-w/2,-h/2,w,h);c.restore()
  }
  function printIllustration(c,id){
    const {line,poly,circ,rings,at}=brush(c);
    const v=values(id), cream='#fff1cc', gold='#e6a23c', ink='#492a26', vermilion='#d33724',
      wine='#882222', coral='#f4714a', pine='#195d49',jade='#4b9373';
    let seed=12097;
    const random=()=>((seed=seed*16807%2147483647)/2147483647);
    const rand=(a,b)=>a+random()*(b-a);
    c.lineJoin='round';c.lineCap='round';
    function path(d,fill,stroke,width=1.6){
      const p=typeof d==='string'?new Path2D(d):d;
      if(fill){c.fillStyle=fill;c.fill(p)}
      if(stroke){c.lineWidth=width;c.strokeStyle=stroke;c.stroke(p)}
      return p
    }
    const pen=(d,color,width)=>path(d,null,color,width);
    const clip=(p,draw)=>{c.save();c.clip(typeof p==='string'?new Path2D(p):p);draw();c.restore()};
    const oval=(x,y,rx,ry,color,stroke,width,angle=0)=>{
      const p=new Path2D();p.ellipse(x,y,rx,ry,angle,0,tau);
      return path(p,color,stroke,width)
    };
    function dust(n,x,y,w,h,col,max=1.6){
      c.fillStyle=col;
      c.beginPath();
      many(n,()=>{let a=rand(x,x+w),b=rand(y,y+h),r=rand(.22,max);
        c.moveTo(a+r,b);c.arc(a,b,r,0,tau)});
      c.fill()
    }
    function hatch(n,x,y,slope,length,tone,space=4,weight=1.3){
      many(n,i=>{let l=length*rand(.64,1.16),p=x+i*space,q=y+rand(-3,3);
        line([[p,q],[p+l*slope,q+l]],tone,rand(.63,1.04)*weight)})
    }
    const star=(x,y,r,color,angle=0)=>at(x,y,angle,r/12,()=>{
      path('M0 -14 Q1.3 -1.8 10 0 Q1.3 1.1 0 14 Q-1.1 1.8 -10 0 Q-2 -1 -0.5 -14',color)
    });
    const shadow=(x,y,w,depth,color)=>at(x,y,0,1,()=>{
      oval(0,0,w,depth,color);
      many(22,()=>{let a=rand(-.9,.25)*w, b=rand(-depth,depth);
        line([[a,b],[a+rand(.1,.82)*w,b-.8]],color,rand(.6,2))})
    });
    // A shared hand-lettered maker's mark for the gift tag.
    function tag(x,y,k,angle){
      at(x,y,angle,k,()=>{
        path('M-20 -30L-10 -43L9 -43L21 -31L20 39L-21 39Z',cream,'#ac693e',1.5);
        circ(0,-33,4,'#c98448');circ(0,-33,2.4,ink);
        pen('M-16 12L-8 -9L0 12M-13 5H-3M0 -9L8 2L15 -10M8 2V12',wine,2.7);
        pen('M-13 21H13',gold,1.5)
      })
    }
    function confetti(x,y,angle,shade,k=1){
      at(x,y,angle,k,()=>{
        path('M-3 -9Q0 -6 3 -9L3 6Q-1 9 -3 7Z',shade);
        path('M-3 4Q-1 2 3 2L3 6Q-1 9 -3 7Z','#52210437')
      })
    }
    function scatter(){
      [[-186,35,2,pine],[-126,-114,-.7,coral],[-190,-73,.55,gold],
        [-66,-188,-.17,vermilion],[85,-166,1.2,pine],[183,-112,.73,gold],
        [216,-15,-.34,vermilion],[181,43,1.2,jade],[153,173,.33,vermilion],
        [-159,159,-.83,gold],[-96,199,1.3,pine],[232,127,.7,coral]].forEach(p=>confetti(...p));
      [[-206,-13,3,coral],[-98,-161,4,pine],[47,-194,3,gold],[204,77,3,vermilion],[-135,185,4,vermilion],[174,-59,3,jade]].forEach(p=>circ(...p));
      pen('M-230 67C-204 87 -199 30 -222 42C-230 49 -207 71 -200 30M124 -90C118 -135 154 -106 137 -98C121 -92 121 -125 149 -141',vermilion,3.5)
    }
    // Sponge slice in three-quarter view. All the sponges, cream layers and
    // filling meet at the same cut corner.
    function cake(out){
      scatter();
      shadow(19,145,171,27,'#7f2d1a1a');
      oval(0,118,199,55,'#317264');
      oval(-2,112,200,56,'#fcdfb1',pine,2.6);
      oval(-2,110,193,50,'#fff4d7',pine,1.7);
      oval(-1,114,165,36,'#ecb47c');
      oval(8,115,154,24,'#b3603763');
      path('M-146 18L66 39Q135 24 142 -11L140 100Q114 121 66 134L-146 102Z','#c3602b',ink,3);
      const slice=path('M-146 -3L64 31L63 127L-146 93Z','#ffe4b0');
      clip(slice,()=>{
        for(let i=0;i<2;i++){
          at(-146,5+52*i,.157,1,()=>{
            path('M-2 0 Q32 2 57 -1T112 0T171 1T219 -1V30L182 29L139 31L100 29L48 30L-2 29Z','#eda252');
            dust(226,0,0,214,30,'#9f3b23a6',1.42);dust(92,0,0,214,28,'#fff1b5',1.6);
            pen('M0 28Q28 31 52 29T101 30T150 28T221 30', '#b5472b',3.5)
          })
        }
        path('M-150 39 L66 72L66 89L-150 56Z','#fff5da');
        many(5,i=>at(-127+42*i,52+i*6.5,.15,1,()=>{
          path('M-17 7 Q-15 -10 -9 -13 Q1 -20 8 -14 Q15 -8 16 6Z',vermilion);
          path('M-11 6 Q-8 -12 0 -12 Q8 -10 10 6L1 1Z','#ff9470');
          line([[0,-7],[-1,6]],cream,2.5)
        }))
      });
      const crust=path('M64 30Q117 23 142 -11L142 91Q117 115 63 128Z','#da7139');
      clip(crust,()=>{
        dust(280,62,-6,80,132,'#8e2e2499',1.6);
        path('M63 65Q113 53 143 23V49Q117 74 63 90Z','#f3b675');
        pen('M62 66Q110 55 145 23',wine,6);
        hatch(22,68,65,-.51,112,'#6f211569',4,1.4)
      });
      pen('M63 35L63 128L-146 94',ink,2);
      path('M-147 -12 L64 13 Q115 7 144 -14L144 3Q137 13 132 12 Q129 29 116 25 Q108 35 100 32 Q98 48 80 39 Q70 47 61 43 L-148 8Z','#f8d898',ink,2);
      path('M-148 -12L104 -62 Q138 -50 144 -14 Q134 10 63 26 Z','#fff5d8',ink,2.6);
      pen('M-134 -9L62 23 Q98 19 116 8','#f9c482',3);
      function creamPeak(x,y,k){
        at(x,y,0,k,()=>{
          path('M-26 0Q-29 -11 -17 -16Q-18 -26 -6 -29Q1 -31 -2 -40Q13 -35 14 -25Q27 -20 22 -12Q35 0 19 5Q-6 15 -26 0Z','#fff6d9','#ad5937',1.7);
          path('M-14 6C-26 -12 8 -13 6 -31Q16 -19 0 -10Q-10 -5 -5 8M5 6Q18 -10 15 -12Q27 -4 13 4','#f2c58c')
        })
      }
      function cherry(x,y,a,k){
        at(x,y,a,k,()=>{
          pen('M0 -11Q-6 -35 19 -54',pine,3);
          path('M0 -14C-21 -24 -28 6 -10 15C7 24 24 8 16 -9Q11 -20 0 -14',vermilion,wine,1.5);
          path('M-14 8Q8 18 14 -10Q24 8 6 17Q-6 21 -14 8',wine);
          pen('M-12 -2Q-11 -7 -7 -7',cream,3.1)
        })
      }
      creamPeak(114,-32,.87);creamPeak(118,-14,1.11);
      cherry(112,-42,.23,1);creamPeak(84,1,.85);cherry(85,-14,.72,.81);
      [[-66,-14,-.078,113,pine],[-8,-20,.032,142,vermilion],[47,-8,.113,112,coral]].forEach(([x,y,angle,h,tone],i)=>at(x,y,angle,1,()=>{
        oval(4,1,14,3,'#b86a45');
        const wax=path('M-8 1L-8 -'+h+'H8V1Q0 5 -8 1',cream,ink,1.9);
        clip(wax,()=>many(9,j=>line([[-10,-5-19*j],[10,-17-19*j]],tone,9)));
        oval(0,-h,8,2.5,cream,ink,1.4);pen('M0 -'+h+'q-3 -6 1 -12',ink,2);
        at(0,-h-9,0,1,()=>{
          if(out){
            pen('M0 -7C17 -22 -13 -21 0 -42','#8d736a99',2.3);
            pen('M1 -12C12 -23 -3 -26 -6 -28','#a389792e',4)
          }else{
            path('M0 1C-20 -5 -8 -22 4 -35C1 -24 26 -4 0 1',vermilion);
            path('M1 0Q-10 -3 -1 -22Q13 -4 1 0',gold);
            path('M1 0Q-5 -3 2 -10Q6 -5 1 0',cream)
          }
        })
      }));
      creamPeak(-113,-7,.81);cherry(-112,-20,-.43,.95);
      for(const [x,y,k] of [[-107,121,3],[-87,111,2],[112,120,4],[119,118,2],[-41,133,4],[21,130,2]])circ(x,y,k,'#bb5227');
      cherry(144,105,.91,1.09);
    }
    // Plum blossom sprig. Smaller buds and angled blossoms converge at
    // different points on the twig rather than a reflected corner ornament.
    function blossom(x,y,angle,k,pale){
      at(x,y,angle,k,()=>{
        [0,1.15,2.49,3.68,5.03].forEach((a,i)=>at(0,0,a,i===2 ? .91 : 1,()=>{
          path('M-1 4C-14 -1 -18 -13 -12 -18Q-8 -23 -2 -20C6 -27 17 -17 12 -8Q11 -3 -1 4Z',pale?'#ffe7ba':'#fa8b70','#a72c24',.9);
          path('M-1 3L-8 -12L-1 -6L4 -14L2 1Z',pale?'#f79470':vermilion)
        }));
        many(11,(i,t)=>{let r=rand(6,12),x=cos(t*tau)*r,y=sin(t*tau)*r;
          line([[0,0],[x,y]],wine,1.15);circ(x,y,1.72,cream)});
        circ(0,0,3,gold)
      })
    }
    function twig(x,y,angle,k){
      at(x,y,angle,k,()=>{
        path('M-2 5L28 -4L61 -2L108 -22L131 -21L164 -36L194 -35L229 -58L196 -31L167 -30L135 -13L108 -12L64 10L31 6L4 14Z','#36191b');
        pen('M5 6L34 0L64 2L110 -19L136 -16L167 -34L193 -33', '#d78e57',1.8);
        pen('M52 5L80 -39L100 -44L117 -72M84 -39L86 -59M128 -17L160 9L190 6L208 18M175 8L205 -5M167 -34L179 -62L205 -74M35 -1L24 -29','#381919',4);
        [[117,-71,1],[85,-60,-.3],[206,-75,.65],[230,-59,.7],[210,19,1.93],[205,-6,1.14],[23,-30,-.4]].forEach(([x,y,a])=>{
          oval(x,y,4.8,8.3,'#f89171','#ffc282',1,a)
        });
        [[14,5,1.2],[60,-3,.81],[80,-39,.61],[119,-18,.98],[165,-35,.66],[159,7,.94],[183,-64,.78],[194,-33,.55]].forEach(([x,y,k],i)=>blossom(x,y,i*2.1,k,i%3!==2))
      })
    }
    function knot(x,y,k){
      at(x,y,PI/4,k,()=>{
        pen('M0 -15H15V0H-15V15H0V-15H-15V0H15V15H0',gold,3.4);
        pen('M-8 -18C-30 -33 -34 -5 -17 -8M8 18C30 33 34 5 17 8',gold,2.7)
      })
    }
    function lantern(){
      const gilt='#ffcd74',carmine='#a5211d';
      cloud(c,-167,-62,.86,'#c37341');cloud(c,174,42,.91,'#d68b49');
      twig(-213,149,-.15,.72);
      pen('M15 -226V-118',gilt,2);
      knot(15,-177,.73);
      at(15,-22,0,1,()=>{
        const form=path('M-59 -102C-199 -78 -193 80 -59 111Q0 124 59 111C193 80 199 -78 59 -102Q0 -113 -59 -102Z','#ec4023','#ffaf44',2.4);
        clip(form,()=>{
          path('M-43 -101C-110 -16 -19 72 -141 60L-165 24L-137 115H137L181 -15L134 13C132 -14 96 -85 54 -102C107 -22 58 102 -43 103C-113 106 -122 13 -43 -101',carmine);
          path('M-25 -109C-82 -63 -80 45 -28 98Q-13 109 6 99C48 49 52 -56 19 -110Z','#ff7230');
          for(let j=-8;j<=8;j++){
            const t=j/8,a=61*t,b=201*t;
            const rib='M'+a+' -103 C'+b+' -68 '+b+' 74 '+a+' 111';
            pen(rib,'#a5271b',4.2);
            c.save();c.translate(-1.5,0);pen(rib,'#ffae45',1.5);c.restore()
          }
          for(let i=0;i<30;i++){
            let y=-110+i*7.4,dy=y+(i-15)*1.11;
            pen('M-163 '+y+' Q0 '+dy+' 163 '+y,'#72150045',1.1)
          }
          dust(1600,-150,-104,300,240,'#ffd05d54',.88);
          hatch(53,-68,66,-.36,52,'#8f0f1b80',4);
        });
        // Brass caps sit over the ribs.
        for(let y of [-105,111]){
          path('M-60 '+(y-10)+'q60 -9 120 0v17q-60 9 -120 0z',gilt,'#782019',1.5);
          pen('M-60 '+y+'q60 6 120 0',carmine,5.6);
          many(14,i=>circ(-53+i*8,y+3*cos((i-6.5)*.2),1.6,cream))
        }
        at(0,3,-.025,1,()=>{
          path('M0 -86L87 0L0 86L-87 0Z','#ac2119',gilt,3);
          pen('M0 -78L78 0L0 78L-78 0Z',gilt,1.5);
          fortune(c,3,0,1.14)
        });
        pen('M0 122V156',gilt,4);
        circ(0,135,10,vermilion);rings(0,135,10,gilt,2);
        path('M-8 151H9Q12 199 -4 236L-38 228Q-10 199 -8 151','#f24926');
        many(15,(i,t)=>{
          let end=-38+37*t;
          pen('M'+(t*15-7)+' 155Q'+(5+23*t)+' 194 '+end+' '+rand(228,239),i%3?gold:'#ff6731',1.75)
        });
        path('M-9 148H10V163H-9Z',gilt);pen('M-8 156H9',carmine,3)
      });
      twig(231,-165,2.96,.86);
      blossom(-173,37,.32,.57,false);blossom(167,114,.72,.65,true);
      [[-127,-126],[132,117],[203,-48],[-188,86],[-203,-119]].forEach(([x,y])=>oval(x,y,4,8,'#ffae85',null,1,1.04))
    }
    // Woven paper and a continuous ribbon. Reuse small parcels underneath the fir.
    function bow(x,y,k,tint=vermilion){
      const low=tint===vermilion?wine:'#814328';
      at(x,y,0,k,()=>{
        path('M2 1C-32 6 -112 -13 -113 -54C-113 -110 -42 -89 2 -7Z',tint,low,2);
        path('M-3 -2Q-57 -70 -104 -54Q-111 -23 -3 -2',low);
        pen('M-8 -11Q-59 -81 -99 -67',coral,4);
        path('M1 2C50 4 134 -19 111 -58C84 -100 27 -48 1 -8Z',tint,low,2);
        path('M1 -2Q57 -50 109 -44Q111 -12 1 -2Z',low);
        pen('M8 -10Q55 -56 97 -55',coral,4);
        path('M-14 -16Q0 -24 13 -15L15 3Q1 12 -16 3Z',tint,low,2);
        pen('M-10 -14Q-2 -17 7 -15',coral,4)
      })
    }
    function present(x,y,k,wrap,top,ribbon,special=false){
      at(x,y,0,k,()=>{
        const rim='#7e3424';
        path('M-143 -36L33 -5L142 -55V79L33 141L-143 108Z',wrap,rim,2);
        path('M33 -5L142 -55V79L33 141Z','#6b311e43');
        pen('M33 -5V141',rim,2);
        if(special){
          const front='M-142 -35L32 -5V141L-142 107Z';
          clip(front,()=>{
            many(10,(i,t)=>many(7,j=>{
              let x=-141+t*192+(j%2?9:0),y=j*22-25+(x+142)*.18;
              at(x,y,.16,1,()=>{path('M-4 0L0 -6L4 0L0 6Z',cream);circ(0,0,1.3,rim)})
            }))
          })
        }
        path('M-146 -50L31 -17L149 -76V-41L33 13L-146 -17Z',wrap,rim,2);
        path('M32 -18L149 -76V-41L33 13Z','#77361b4a');
        path('M-146 -50L-28 -103L149 -76L32 -17Z',top,rim,2);
        path('M-78 -37L-43 -31V127L-78 120Z',ribbon);
        path('M76 -40L108 -55V99L76 117Z',ribbon);
        path('M76 -40L108 -55V99L76 117Z','#6e181e53');
        path('M-78 -37L-43 -31L76 -86L41 -92Z',ribbon);
        path('M-105 -69L-73 -83L108 -55L76 -40Z',ribbon);
        pen('M-142 -15L33 16L141 -37','#68290e62',5);
        pen('M-71 -34L-71 121M-50 -30L-50 126M81 -39V112M103 -50V101','#ffdfa783',2.1);
        if(special){
          path('M-2 -61Q-64 -68 -120 -31Q-141 -21 -165 -26L-152 -48L-172 -59C-86 -61 -90 -104 -2 -61',vermilion,wine,1.5);
          path('M2 -58Q56 -63 117 -19Q141 -2 166 -20L151 -27L158 -54C113 -24 83 -85 2 -58',vermilion,wine,1.5);
          pen('M0 -58 Q16 -54 -5 -26 Q-18 -14 -10 21',ink,1.8);tag(-4,45,.88,-.24)
        }
        bow(1,-60,special?1.05:.86,ribbon)
      })
    }
    function parcels(open){
      if(!open){
        shadow(14,144,158,21,'#9c482d26');present(-2,8,1.1,'#e3a844','#ffe3a4',vermilion,true);
        return
      }
      // The lid is leaning against the same box. Tissue folds over its edge.
      shadow(-2,149,208,20,'#88493221');
      at(-20,12,-.08,1,()=>{
        path('M-136 -47L-35 -111L126 -85V36L18 122L-136 93Z','#aa5f33',ink,2.4);
        path('M-131 -46L-34 -104L120 -82L22 -19Z','#713d2a');
        path('M-119 -19L-141 -91L-104 -87L-80 -125L-12 -80L35 -157L75 -117L110 -127L83 -4Z','#ffe8c2','#a56343',1.8);
        path('M-115 -35L-130 -88L-75 -63L-78 -120L-12 -80L-35 -34L12 -62L39 -149L28 -57L96 -119L66 -21Z','#dea978');
        const openSide=path('M-136 -47L19 -20V122L-136 93Z','#e2ac63',ink,2);
        clip(openSide,()=>many(8,i=>many(7,j=>star(-128+i*20,-35+j*22+i*3,4.5,cream,i*.05))));
        path('M-120 -60L-35 -53L-18 -65L8 -30L-28 -9L-57 60L-90 24L-112 29L-100 -35Z','#fff2d8','#965534',1.7);
        path('M-91 -44L-66 -3L-54 52L-48 -14L-14 -35Z','#f2c78e')
      });
      at(127,64,.44,.82,()=>{
        path('M-90 -120L82 -120L108 -92V136L-70 136L-90 113Z','#ac683b',ink,2.5);
        path('M-70 -93L108 -92V136H-70Z','#f7c977',ink,2.2);
        many(6,i=>many(8,j=>star(-56+i*29,-79+j*28,6,cream)));
      });
      path('M-215 98C-144 149 -167 69 -104 80C-29 91 -73 183 -5 168S103 126 157 180L125 179L116 201C61 139 13 230 -49 183C-98 149 -55 96 -116 110C-177 156 -196 130 -215 126Z','#bc5031',wine,1.6);
      pen('M-118 103C-76 28 -10 114 -61 122C-97 130 -70 78 5 102',wine,1.5);tag(9,125,.81,-.38)
    }
    function sprig(x,y,k,angle,color,tip){
      at(x,y,angle,k,()=>{
        pen('M0 0Q81 19 165 -12',color,3);
        for(let j of [-1,1]){
          many(24,(i,t)=>{
            const a=t*154,b=.181*a-.00154*a*a,end=rand(26,39)*(1-t*.61),h=j*rand(26,36)*(1-t*.7);
            const q=a+end,w=b+h-end*t*.22;
            path('M'+a+' '+(b+2)+'Q'+(a+end*.55)+' '+(b+h*.25)+' '+q+' '+w+'Q'+(a+end*.63)+' '+(b+h*.83)+' '+a+' '+(b-2),color);
            if(i%3===0)line([[a+7,b+h*.22],[q,w]],tip,1.13)
          })
        }
      })
    }
    function snow(x,y,k,shade){
      at(x,y,.2,k,()=>many(6,(i,t)=>at(0,0,t*tau,1,()=>{
        line([[0,0],[0,-15]],shade,1.6);
        line([[-4,-11],[0,-7],[4,-11]],shade,1.45)
      })))
    }
    function fir(){
      const day=id==='first',eve=id==='eve',full=id==='christmas';
      const back=day?'#265a48':'#184c3b',middle=day?'#256754':eve?'#357762':'#267357',
        light=day?'#50926d':eve?'#69a8a0':'#61a776', tips=day?'#94b488':eve?'#b8d2b7':'#a5c579';
      shadow(4,185,full?174:117,20,day?'#3a6c492b':'#08181066');
      path('M-13 -142L10 -146L16 158H-15Z','#995230');
      path('M-55 145L59 144L46 190H-42Z','#ae462b','#5e2922',2.4);
      pen('M-51 157L54 156M-44 181L48 181',gold,4);
      // Off-axis, layered fir boughs, with a few snow-covered tips.
      for(let i=6;i>=0;i--){
        const y=-166+i*42;
        for(let side of [-1,1]){
          const w=(52+i*21)*rand(.92,1.03);
          at(-side*8,y+rand(-8,7),0,1,()=>{
            c.scale(side,1);
            path('M-9 -8Q'+(w*.28)+' 52 '+(w*.84)+' 61Q'+(w*.49)+' 95 -12 74Z',back);
            for(let j=5;j>=0;j--){
              let a=.38+j*.11;
              sprig(1,8+j*4,w*.0059*a+.07,1.33-.166*j+(6-i)*.051,j%3===0?middle:back,middle)
            }
            sprig(0,7,w*.0057,.56+(6-i)*.056,middle,light);
            sprig(1,6,w*.0046,.82+(6-i)*.05,light,tips);
            sprig(1,10,w*.0039,1.1,middle,tips);
            if(!full){
              const q=w*.76,r=w*.44+16;
              path('M'+q+' '+r+'q-12 -9 -27 -10q-4 -9 -16 -7l-20 -7q6 9 16 11q6 7 13 6q14 9 34 7',day?'#faf9e6':'#b5d6cb')
            }
          })
        }
      }
      sprig(-4,-126,.27,-1.52,light,tips);
      for(let i=0;i<5;i++){
        const x=24+i*27,y=-105+i*55;
        at(0,y,i%2 ? .074 : -.095,1,()=>{
          let cable=new Path2D();cable.moveTo(-x,0);cable.quadraticCurveTo(-8,53,x,-1);
          path(cable,null,day?'#dbc476':'#d9aa56',1.34);
          const n=5+i*2;
          many(n,(j,t)=>{
            let u=t+.5/n,X=x*(u*2-1),Y=106*u*(1-u);
            if(day&&j%3)return;
            if(!day&&(!eve||j%2===1))circ(X,Y,9,'#ffae352b');
            circ(X,Y,full?4.3:3.6,day?'#eeaf3d':'#ffe094');
            if(!day)circ(X-1,Y-1,2,cream)
          })
        })
      }
      if(!day){
        [[-9,-68],[29,-56],[-43,-3],[66,27],[-28,46],[-75,82],[79,95],[32,108],[-54,119],[7,12],[120,119],[-98,116]].forEach(([x,y],i)=>{
          if(!full&&i%2===1)return;
          line([[x,y-11],[x+(x<0?9:-9),y-25]],'#a1a969',1.45);
          c.fillStyle=gold;c.fillRect(x-3,y-13,6,6);
          circ(x,y,9,i%3?vermilion:'#ffb14b');
          oval(x-3,y-4,3,1.8,cream,null,1,-.66);
          if(i%3===0)pen('M'+(x-8)+' '+y+'q7 5 16 0',cream,1.6)
        })
      }
      at(-1,-183,-.078,1,()=>{
        path('M0 -37L9 -10L37 -9L14 7L22 33L0 17L-24 32L-14 6L-35 -10L-9 -11Z',gold,'#ffde87',1.8);
        path('M0 -35V0L-34 -10L-10 -11M35 -9L0 0L20 30L14 6M0 0L-22 30L0 16Z','#fff0a6')
      });
      if(full){
        present(93,145,.44,'#d9412c','#ee7852','#ffc974');
        present(-109,171,.3,'#ffd085',cream,vermilion);
        present(25,182,.26,'#d39937','#f5d18a',vermilion)
      }
      [[-163,-49,.87],[167,-105,.55],[145,4,.73],[-85,-167,.45],[192,59,.4]].forEach(p=>snow(...p,day?'#488571':cream));
      many(61,()=>{
        let x=rand(-223,221),y=rand(-191,133);
        if(abs(x)>(y+230)*.51+19)circ(x,y,rand(.8,2.6),day?'#549c85':'#fff5dbcc')
      })
    }
    function flower(x,y,k,a){
      at(x,y,a,k,()=>{
        many(8,(i,t)=>at(0,0,t*tau,1,()=>{
          path('M0 0Q-14 -22 -5 -32Q7 -40 9 -24Q8 -10 0 0','#fff9e0','#94754c',1.25);
          pen('M0 -4L2 -24','#e8c990',1.2)
        }));
        circ(0,0,10,gold);circ(-2,-2,7,'#ffcb41');
        many(11,(i,t)=>circ(7*cos(t*tau),7*sin(t*tau),1.2,'#ad5427'))
      })
    }
    function leaf(x,y,a,k,tone){
      at(x,y,a,k,()=>{
        path('M0 0Q-33 -8 -27 -49Q-22 -68 -25 -82Q29 -50 0 0Z',tone);
        pen('M0 0Q-13 -24 -22 -74','#f4df918b',1.75);
        many(4,i=>pen('M'+(-6-3*i)+' '+(-17-11*i)+'l-12 -7','#e5d5a283',1.15))
      })
    }
    function greenery(x,y,k,a){
      at(x,y,a,k,()=>{
        pen('M0 30Q-32 -60 6 -219',pine,3.2);
        [[-7,-3,-.79,1],[-12,-35,.93,1],[-13,-69,-.62,1.06],[-12,-99,1.21,.9],[-8,-135,-.65,.83],[-5,-159,.88,.82],[1,-187,.22,.8]].forEach(([x,y,a,k],i)=>leaf(x,y,a,k,i%2?'#628547':pine))
      })
    }
    function egg(x,y,k,a,first){
      at(x,y,a,k,()=>{
        const shell=path('M0 -146C-66 -146 -109 -23 -103 36C-99 99 -55 135 4 134C58 133 105 96 105 24C105 -48 64 -147 0 -146Z',first?'#d26457':'#cddca8','#634936',2.7);
        clip(shell,()=>{
          dust(1440,-107,-145,218,279,first?'#8e2c2680':'#2a5a4299',1.6);
          if(first){
            [-78,-63,-39,40,52,77,91].forEach((y,i)=>{
              pen('M-110 '+y+'q105 40 220 0',i===2||i===5?gold:cream,i%2?4:2.6)
            });
            many(10,i=>{
              let x=-112+i*25;
              path('M'+x+' -6l12 22l13 -22l-13 -23Z',cream);
              circ(x+12,-6,4,vermilion)
            });
            many(8,i=>oval(-85+i*25,46-abs(i-3)*3,4,7,cream,null,1,.56))
          }else{
            pen('M-90 83Q-32 -66 45 -83 M-90 83Q2 2 100 21',pine,3);
            [[-71,42,-.35],[-55,12,.94],[-37,-11,-.36],[-14,-40,1.35],[11,-61,.14],[2,32,2.31],[36,19,1.03]].forEach(p=>leaf(...p,.62,pine));
            flower(21,-26,.73,.38);flower(-36,55,.7,.44);flower(55,52,.54,-.18)
          }
          path('M75 -146C136 88 -26 122 -115 54L-98 135H114V-145Z','#412d2429');
          hatch(46,-16,78,-.82,108,'#3d33264c',4.3)
        })
      })
    }
    function spring(){
      shadow(-2,151,172,23,'#6c8a4e38');
      greenery(76,145,.96,.56);greenery(-60,135,1.1,-.57);greenery(-18,99,1,-.06);
      flower(-158,-99,.87,.12);flower(135,-140,1.2,.44);flower(192,-81,.61,.18);
      egg(51,-5,1.14,.21,true);egg(-82,54,.88,-.28,false);
      leaf(109,145,1.24,1.2,pine);leaf(112,152,1.85,.83,jade);leaf(-132,143,-.68,.95,pine);
      flower(106,130,1.07,-.28);flower(48,152,.81,.36);flower(-178,104,.62,.38)
    }
    function shell(x,y,r,n,tints){
      at(x,y,0,r/140,()=>{
        many(n,(i,t)=>{
          let a=t*tau+rand(-.045,.045),length=rand(73,147);
          const X=cos(a)*length,Y=sin(a)*length;
          const hue=tints[i%tints.length],b=rand(28,71),drift=rand(-8,12);
          let tip=rand(.68,1.06),tail=rand(.09,.38);
          if(i%7===0)tip*=.57;
          const place=t=>[t*X+drift*t*t,Y*t+b*t*t];
          const steps=18;
          for(let j=0;j<steps;j++){
            let t=tail+(tip-tail)*j/steps;
            if(j>11&&random()<.28)continue;
            c.globalAlpha=.23+.71*j/steps;
            line([place(t),place(t+.034)],hue,(1.1+j*.063)*rand(.62,1.14))
          }
          c.globalAlpha=1;
          let [u,v]=place(tip);
          circ(u,v,rand(1,2.35),i%2?cream:hue);
          many(4,()=>circ(u+rand(-5,5),v+rand(-6,11),rand(.55,1.5),hue))
        });
        many(80,()=>{let a=rand(0,tau), r=rand(0,25);circ(cos(a)*r,sin(a)*r,rand(.4,1.6),cream)})
      })
    }
    function fireworks(){
      const glint=['#ffe1a1','#e18545','#f9be6a',cream];
      shell(122,-114,85,62,['#d84421','#fa8455','#ffb893']);
      shell(-58,-60,155,105,glint);
      shell(89,53,105,71,['#a5cfca','#ecdda5','#fffadb']);
      pen('M-92 203Q-128 133 -62 18M146 192Q134 155 104 80','#ffdfaa92',1);
      many(92,i=>{let x=rand(-211,221),y=rand(-195,200);
        if(i%17===0)star(x,y,rand(4,8),cream);else circ(x,y,rand(.5,1.3),glint[i%4])})
    }
    function balloons(){
      [[-69,-45,-.38,'#ec9f33','#ae4926'],[65,-53,.31,'#588f80','#2c5847'],[0,-86,-.03,'#e35239','#922b22']].forEach(([x,y,a,body,shade])=>{
        const bx=x-69*sin(a),by=y+69*cos(a);
        pen('M'+bx+' '+by+'Q'+bx+' 64 11 116Q9 133 '+(bx*.43)+' 155','#fcd99c',1.3);
        at(x,y,a,1,()=>{
          const shape=path('M0 67C-41 44 -79 -37 -29 -63C3 -81 50 -69 53 -24C57 17 34 47 0 67Z',body,shade,1.8);
          clip(shape,()=>{path('M32 -85Q77 -4 -6 43L-4 90H66V-77Z',shade);
            hatch(26,13,0,-.72,68,'#522e2a42',3)});
          path('M0 62L7 77H-8Z',body,shade,1.4);
          pen('M-40 -18Q-39 -39 -24 -45',cream,5)
        })
      })
    }
    function backdrop(foot){
      const scale=foot?1:.79;
      if(id==='lunar'){
        if(foot){
          cloud(c,-140,-38,.71,'#c57845');
          packet(c,-41,-4,-.28,1.36);packet(c,51,-14,.19,1.32);
          twig(149,-140,3.08,.71);blossom(113,77,.45,1.12,true)
        }else{
          twig(-322,-211,-.11,.96);twig(315,192,3.14,1.22);
          cloud(c,213,-163,.81,'#dda660');cloud(c,-242,120,.76,'#dda660')
        }
      }else if(id==='birthday'){
        if(foot)balloons();
        many(34,()=>{
          let q=rand(0,tau),r=rand(.68,1);
          confetti(cos(q)*r*(foot?215:384),sin(q)*r*(foot?139:291),rand(0,PI),[coral,'#74b9a4',cream,gold][Math.floor(random()*4)],scale)
        })
      }else if(id==='newyear'){
        if(foot)shell(0,-45,143,73,[gold,cream,coral]);
        else{shell(235,-160,142,74,[gold,cream]);shell(-226,95,125,61,['#a8d5cc','#e28e68'])}
      }else if(id==='easter'){
        if(foot){
          greenery(-33,121,1.09,-.36);greenery(11,129,.94,.63);
          flower(-93,-93,.76,-.22);flower(79,-55,1.27,.17);flower(-8,-8,.93,.44)
        }else{
          greenery(-257,217,1,-.32);greenery(288,-217,.99,2.86);
          flower(286,-118,1.08,.3);flower(-244,174,.91,.45)
        }
      }else if(id==='boxing'||id==='last'){
        if(foot){at(-9,-8,-.13,.84,()=>parcels(id==='last'))}
        else{
          pen('M-364 33Q-204 -193 -380 -261M135 323Q100 239 412 61',vermilion,38);
          pen('M-364 33Q-204 -193 -380 -261M135 323Q100 239 412 61',gold,2);
          bow(221,-142,.77)
        }
      }else{
        if(foot){
          sprig(-145,-98,1.71,.65,jade,'#aac8a7');sprig(-115,-63,1.28,1.13,pine,jade);
          sprig(-83,-49,1.55,.19,pine,jade);bow(-69,-62,.67);
          for(const [x,y] of [[-62,-27],[-137,39],[-89,74],[49,73],[118,-94]])snow(x,y,.63,cream)
        }else{
          sprig(-305,-244,1.27,1.34,jade,'#a3c782');sprig(322,212,1.51,-2.56,jade,'#b9d4b6');
          sprig(339,180,1.52,-1.79,pine,jade);sprig(-285,-200,.95,.23,pine,jade);
          snow(220,-158,.91,cream);snow(-233,128,.83,cream)
        }
      }
    }
    function divider(w,h,small){
      const y=h/2,tone=v.foil,muted=blend(tone,v.bg,.54);
      if(small||id==='ordinary'){
        line([[0,y],[w,y]],id==='ordinary'?muted:blend(tone,v.bg,.64),1);
        return
      }
      if(['first','eve','christmas'].includes(id)){
        const n=Math.max(1,Math.round(w/278)),l=w/n;
        many(n,i=>at(i*l,0,0,1,()=>{
          const p=new Path2D();p.moveTo(0,2);p.quadraticCurveTo(l*.49,h*.94,l,2);path(p,null,muted,1.35);
          many(8,j=>{
            let t=(j+.5)/8,x=t*l,Y=2+2*t*(1-t)*(h*.94-2);
            const on=id==='christmas'||id==='eve'&&j%2===1||j===3;
            at(x,Y,(.5-t)*.52,1,()=>{
              line([[0,0],[0,3]],muted,1.4);
              oval(0,5.1,2.5,3.55,on?(j%3?cream:coral):muted,on?gold:muted,.75)
            })
          })
        }));return
      }
      const mid=w/2;
      line([[0,y],[mid-26,y]],muted,1);line([[mid+26,y],[w,y]],muted,1);
      at(mid,y,0,1,()=>{
        if(id==='lunar'){
          blossom(0,0,.4,.49,true);
          for(let x of [-19,19])poly([[x-4,0],[x,-4],[x+4,0],[x,4]],gold)
        }else if(id==='easter'){
          flower(0,0,.31,.05);leaf(-10,3,-1.04,.19,pine);leaf(9,-1,1.67,.19,pine)
        }else if(id==='birthday'){
          confetti(-15,2,-.59,vermilion,.63);confetti(0,-2,.19,gold,.72);confetti(14,1,.83,pine,.59);
          circ(-7,6,1.9,coral);circ(20,-7,1.6,coral)
        }else if(id==='newyear'){
          star(0,0,10,cream);star(-15,1,4,gold);star(13,-2,5,gold)
        }else{
          pen('M-28 0C-7 0 -3 -11 11 -9C22 -5 6 4 0 0C-21 -14 -25 -4 -8 -2L28 0M0 0L-10 9M0 0L9 8',tone,2.5)
        }
      })
    }
    function hero(out){
      if(id==='birthday')cake(out);
      else if(id==='lunar')lantern();
      else if(id==='easter')spring();
      else if(id==='newyear')fireworks();
      else if(id==='boxing'||id==='last')parcels(id==='last');
      else if(id!=='ordinary')fir();
      paper(c,534,474)
    }
    return {hero,backdrop,divider}
  }
  function surface(c,id,w,h,mode){
    const tools=printIllustration(c,id);
    if(mode==='line'||mode==='small')return tools.divider(w,h,mode==='small');
    if(id==='ordinary')return;
    const foot=mode==='foot',compact=foot&&h<126;
    const z=compact?Math.min(w/457,h/394):foot?Math.min(w/1210,h/503):Math.min(w/640,h/555);
    c.save();
    c.translate(w*(compact ? .5 : foot ? .814 : .5),h*(compact ? .54 : foot ? .41 : .49));
    c.scale(z,z);tools.backdrop(foot);paper(c,foot?510:756,foot?434:650);
    c.restore()
  }
  const marks={
    ordinary:'<path d="M2 12H22M12 2V22M5 5L19 19M5 19L19 5"/>',
    birthday:'<path d="M3 21H21M5 18V12Q8 8 12 12T19 12V18ZM12 12V7M12 5Q8 3 12 1Q16 3 12 5Z"/>',
    first:'<path d="M12 1L15 9L23 12L15 15L12 23L9 15L1 12L9 9Z"/>',
    eve:'<path d="M12 1V23M2 6L22 18M2 18L22 6M8 4L12 8L16 4M8 20L12 16L16 20M2 11L8 10L6 4M22 13L16 14L18 20"/>',
    christmas:'<path d="M12 1L18 9H15L20 15H17L22 20H2L7 15H4L9 9H6ZM12 20V23"/>',
    boxing:'<path d="M2 8H22V12H2ZM4 12V22H20V12M12 8V22M12 8C-3 7 8 -6 12 7C16 -6 27 7 12 8Z"/>',
    last:'<path d="M2 21C4 15 20 9 21 5C22 1 10 -2 12 11C12 18 23 24 22 21M12 10C4 -4 -4 9 12 10Z"/>',
    newyear:'<path d="M12 1V8M12 16V23M1 12H8M16 12H23M4 4L9 9M15 15L20 20M4 20L9 15M15 9L20 4"/>',
    lunar:'<path d="M8 2H16V5H8ZM8 5C0 7 0 15 8 17H16C24 15 24 7 16 5M8 17H16V19H8ZM12 19V23M10 5Q6 11 10 17M14 5Q18 11 14 17"/>',
    easter:'<path d="M12 22C-1 22 5 2 12 2S25 22 12 22ZM5 12L8 15L12 12L16 15L19 12M6 9Q12 11 18 9"/>'
  };
  function symbol(id){return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round">'+marks[id]+'</svg>'}
  const sizes=new WeakMap();
  function draw(el,id,mode){
    let w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;
    let r=Math.min(devicePixelRatio||1,2);
    if(mode==='hero'||mode==='line'||mode==='small')r=Math.max(1.5,r);
    if(el.width!==Math.round(w*r)||el.height!==Math.round(h*r)){
      el.width=Math.round(w*r);el.height=Math.round(h*r);
    }
    let c=el.getContext('2d');c.setTransform(r,0,0,r,0,0);c.clearRect(0,0,w,h);c.save();
    if(mode==='hero'){
      c.translate(w/2,h/2);const z=Math.min(w/535,h/475);c.scale(z,z);printIllustration(c,id).hero(el.dataset.out==='yes')
    }else surface(c,id,w,h,mode);
    c.restore();
    sizes.set(el,w+':'+h+':'+id)
  }
  const obs=new ResizeObserver(entries=>{for(let {target:t} of entries){
    const id=t.dataset.look||document.documentElement.dataset.edition;
    if(sizes.get(t)!==t.clientWidth+':'+t.clientHeight+':'+id)draw(t,id,t.dataset.tone)
  }});
  function refresh(){
    document.querySelectorAll('canvas[data-tone]').forEach(t=>{
      const id=t.dataset.look||document.documentElement.dataset.edition;
      draw(t,id,t.dataset.tone);obs.observe(t);
    })
  }
  return {refresh,symbol,values,draw};
})();
