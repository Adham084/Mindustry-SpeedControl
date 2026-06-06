let enabled = false;
let offset = 0;
let slider = null;
let isMultiplayer = Vars.net.active();

// "CC6EAF" is pink from BetaMindy
const colors = [Pal.lancerLaser, Pal.accent, Color.valueOf("cc6eaf")];

// ================ main =================

if (Vars.headless) {
    print("This mod is meant for clients with GUI and won't do anything on headless servers!");
    return;
}

function setSpeed(power) {
    const speed = Math.pow(2, power);

    Time.setDeltaProvider(() => {
        return Math.min(
            Core.graphics.getDeltaTime() * 60 * speed,
            3 * speed
        );
    });
}

Events.on(WorldLoadEvent, () => {
	slider.setValue(0);
	isMultiplayer = Vars.net.active();
});

Events.on(ClientLoadEvent, () => {
    Vars.ui.hudGroup.fill(null, full => {
        full.name = "speed-control";
        full.bottom().left();
        
        full.visibility = () => {
            if (isMultiplayer) {
                return false;
            }
            
            if (!Vars.ui.hudfrag.shown || Vars.ui.minimapfrag.shown()) {
                return false;
            }
            
            if (!Vars.mobile) {
                return true;
            }
            
            const input = Vars.control.input;
            return input.lastSchematic == null || input.selectPlans.isEmpty();
        };
       
        full.table(Tex.pane, table => {
            table.name = "speed-control/inner";
            table.visibility = () => enabled;
            
            let factorLabel = null;
            
            slider = new Slider(-8, 8, 1, false);
            slider.setValue(0);
            slider.moved(value => {
                setSpeed(value);
                factorLabel.color(Tmp.c1.lerp(colors, (value + 8) / 16));
            });
            
            factorLabel = table.label(() => {
                const power = slider.getValue();
                return power >= 0 ? "x" + Math.pow(2, power) : "x1/" + Math.pow(2, -power);
            }).growX().width(8.5 * 8).color(Pal.accent);
            
            const resetButton = table.button(new TextureRegionDrawable(Icon.refresh), 24, () => slider.setValue(0)).padLeft(6).get();
            resetButton.getStyle().imageUpColor = Pal.accent;
            
            table.add(slider).padLeft(6).minWidth(200);
            
            offset = table.getPrefWidth();
        });
        
        const playIcon = new TextureRegionDrawable(Icon.play);
        const lockIcon = new TextureRegionDrawable(Icon.lock);
        
        const lockButton = full.button(playIcon, 24, () => {
            enabled = !enabled;
                
            if (enabled) {
                lockButton.getStyle().imageUp = lockIcon;
                full.moveBy(offset, 0);
            } else {
                lockButton.getStyle().imageUp = playIcon;
                full.moveBy(-offset, 0);
            }
        }).padLeft(-4).height(72).get();
         
        const style = lockButton.getStyle();
        style.up = Tex.buttonSideRight;
        style.down = Tex.buttonSideRightDown;
        style.over = Tex.buttonSideRightOver;
        
        full.moveBy(-offset, 0);
        
        if (Vars.mobile)
            full.moveBy(0, Scl.scl(46 * 3));
    });
});
