import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { EmojiModule } from './emoji.module';

describe('EmojiComponent', () => {
  it('should emit `emojiOver` when it has observers', () => {
    @Component({
      template: '<ngx-emoji (emojiOver)="onEmojiOver()"></ngx-emoji>',
      standalone: false,
    })
    class TestComponent {
      onEmojiOverCalled = false;

      onEmojiOver() {
        this.onEmojiOverCalled = true;
      }
    }

    TestBed.configureTestingModule({
      imports: [EmojiModule],
      declarations: [TestComponent],
    });

    const fixture = TestBed.createComponent(TestComponent);
    fixture.detectChanges();

    const emoji = fixture.nativeElement.querySelector('span.emoji-mart-emoji');
    emoji.dispatchEvent(new MouseEvent('mouseenter'));

    expect(fixture.componentInstance.onEmojiOverCalled).toBeTrue();
  });

  it('should emit `emojiLeave` when it has observers', () => {
    @Component({
      template: '<ngx-emoji (emojiLeave)="onEmojiLeave()"></ngx-emoji>',
      standalone: false,
    })
    class TestComponent {
      onEmojiLeaveCalled = false;

      onEmojiLeave() {
        this.onEmojiLeaveCalled = true;
      }
    }

    TestBed.configureTestingModule({
      imports: [EmojiModule],
      declarations: [TestComponent],
    });

    const fixture = TestBed.createComponent(TestComponent);
    fixture.detectChanges();

    const emoji = fixture.nativeElement.querySelector('span.emoji-mart-emoji');
    emoji.dispatchEvent(new MouseEvent('mouseleave'));

    expect(fixture.componentInstance.onEmojiLeaveCalled).toBeTrue();
  });

  it('should emit `emojiClick` when it has observers', () => {
    @Component({
      template: '<ngx-emoji (emojiClick)="onEmojiClick()"></ngx-emoji>',
      standalone: false,
    })
    class TestComponent {
      onEmojiClickCalled = false;

      onEmojiClick() {
        this.onEmojiClickCalled = true;
      }
    }

    TestBed.configureTestingModule({
      imports: [EmojiModule],
      declarations: [TestComponent],
    });

    const fixture = TestBed.createComponent(TestComponent);
    fixture.detectChanges();

    const emoji = fixture.nativeElement.querySelector('span.emoji-mart-emoji');
    emoji.dispatchEvent(new MouseEvent('click'));

    expect(fixture.componentInstance.onEmojiClickCalled).toBeTrue();
  });
});
